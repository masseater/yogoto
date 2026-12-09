import { useAtomRefresh } from "@effect/atom-react";
import { useFollowing } from "@r_masseater/masseater-utils/desktop-shell/media-notes";
import { useCallback } from "react";

import { jobsAtom } from "#/job/index.ts";
import { songsAtom } from "#/song/index.ts";

/** @hime5 yogoto-desktop.library.changed-event */
const CHANGED = "yogoto://changed";

export const useLibraryChanges = (): void => {
  const jobs = useAtomRefresh(jobsAtom);
  const songs = useAtomRefresh(songsAtom);
  const refresh = useCallback(() => {
    jobs();
    songs();
  }, [jobs, songs]);
  useFollowing({ event: CHANGED, refresh });
};
