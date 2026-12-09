import { useAtomValue } from "@effect/atom-react";
import { Array as Arr, Option, pipe } from "effect";
import { AsyncResult, Atom } from "effect/reactivity";
import type { ModelInfo, Song } from "yogoto-protocol";

import { fetchModels, fetchSongs } from "#/api/index.ts";
import { runtime } from "#/lib/index.ts";

/**
 * @hime5 yogoto-desktop.song.songs-atom
 * @internal
 */
export const songsAtom = runtime.atom(fetchSongs);

/**
 * @hime5 yogoto-desktop.song.models-atom
 * @internal
 */
export const modelsAtom = runtime.atom(fetchModels);

/**
 * @hime5 yogoto-desktop.song.selected-atom
 * @internal
 */
export const selectedAtom = Atom.make(Option.none<string>());

export const useSongs = (): readonly Song[] =>
  AsyncResult.getOrElse(useAtomValue(songsAtom), Arr.empty);

export const useModels = (): readonly ModelInfo[] =>
  AsyncResult.getOrElse(useAtomValue(modelsAtom), Arr.empty);

export const useSelectedSong = (): Option.Option<Song> => {
  const songs = useSongs();
  const selected = useAtomValue(selectedAtom);
  return pipe(
    selected,
    Option.flatMap((id) => Arr.findFirst(songs, (song) => song.id === id)),
    Option.orElse(() => Arr.head(songs)),
  );
};
