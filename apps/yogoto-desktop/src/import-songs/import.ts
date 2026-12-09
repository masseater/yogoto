import { Array as Arr, Effect, String as Str, pipe } from "effect";
import { Atom, AtomRegistry } from "effect/reactivity";

import { chooseAudioFiles, importSong } from "#/api/index.ts";
import { jobsAtom } from "#/job/index.ts";
import { runtime } from "#/lib/index.ts";

/**
 * @hime5 yogoto-desktop.import-songs.link-text-atom
 * @internal
 */
export const linkTextAtom = Atom.make("");

export const linesOf = (text: string): readonly string[] =>
  pipe(Str.split(text, /\s+/u), Arr.map(Str.trim), Arr.filter(Str.isNonEmpty));

const imported = Effect.fnUntraced(function* imported(locations: readonly string[]) {
  yield* Effect.forEach(locations, importSong, { discard: true, concurrency: 1 });
  const registry = yield* AtomRegistry.AtomRegistry;
  registry.refresh(jobsAtom);
});

/**
 * @hime5 yogoto-desktop.import-songs.import-atom
 * @internal
 */
export const importAtom = runtime.fn(imported);

/**
 * @hime5 yogoto-desktop.import-songs.choose-atom
 * @internal
 */
export const chooseAtom = runtime.fn(
  Effect.fnUntraced(function* choose() {
    const files = yield* chooseAudioFiles;
    yield* imported(files);
  }),
);
