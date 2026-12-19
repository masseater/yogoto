import { Array as Arr, Effect, Number as Num, Option, String as Str, pipe } from "effect";
import { HttpClient } from "effect/http";
import { Atom } from "effect/reactivity";

import { runtime } from "#/lib/index.ts";

/** @hime5 yogoto-desktop.play-stems.track */
export type Track = Readonly<{ stem: string; buffer: AudioBuffer; peaks: readonly number[] }>;

/** @hime5 yogoto-desktop.play-stems.peak-buckets */
const BUCKETS = 800;

/** @hime5 yogoto-desktop.play-stems.tracks.first-index */
const FIRST = 0;

/** @hime5 yogoto-desktop.play-stems.tracks.bucket-step */
const STEP = 1;

/** @hime5 yogoto-desktop.play-stems.tracks.load-concurrency */
const LOADING_AT_ONCE = 2;

/** @hime5 yogoto-desktop.play-stems.tracks.url-separator */
const URL_SEPARATOR = "\n";

/**
 * @hime5 yogoto-desktop.play-stems.audio-context
 * @internal
 */
export const context = new AudioContext();

const peakIn = (samples: Float32Array, bucket: number, size: number): number => {
  let peak = FIRST;
  for (const sample of samples.subarray(bucket * size, (bucket + STEP) * size)) {
    peak = Math.max(peak, Math.abs(sample));
  }
  return peak;
};

const peaksOf = (buffer: AudioBuffer): readonly number[] => {
  const size = Math.max(STEP, Math.floor(buffer.length / BUCKETS));
  const channels = Arr.makeBy(buffer.numberOfChannels, (channel) => buffer.getChannelData(channel));
  return Arr.makeBy(BUCKETS, (bucket) =>
    pipe(
      channels,
      Arr.map((samples) => peakIn(samples, bucket, size)),
      Arr.max(Num.Order),
    ),
  );
};

const stemOf = (url: string): string =>
  pipe(
    Str.split(url, "/"),
    Arr.last,
    Option.map((name) => pipe(decodeURIComponent(name), Str.split("."), Arr.headNonEmpty)),
    Option.getOrElse(() => url),
  );

const loaded = Effect.fnUntraced(function* loaded(url: string) {
  const client = yield* HttpClient.HttpClient;
  const response = yield* client.get(url);
  const bytes = yield* response.arrayBuffer;
  const buffer = yield* Effect.promise(() => context.decodeAudioData(bytes));
  const track: Track = { stem: stemOf(url), buffer, peaks: peaksOf(buffer) };
  return track;
});

export const keyOf = (urls: readonly string[]): string => Arr.join(urls, URL_SEPARATOR);

/** @internal */
export const tracksAtom = Atom.family((key: string) =>
  runtime.atom(
    Effect.forEach(Str.split(key, URL_SEPARATOR), loaded, { concurrency: LOADING_AT_ONCE }),
  ),
);
