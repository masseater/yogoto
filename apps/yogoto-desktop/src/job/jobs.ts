import { useAtomValue } from "@effect/atom-react";
import { Array as Arr } from "effect";
import type { Option } from "effect";
import { AsyncResult } from "effect/reactivity";
import type { Job } from "yogoto-protocol";

import { fetchJobs } from "#/api/index.ts";
import { runtime } from "#/lib/index.ts";

/**
 * @hime5 yogoto-desktop.job.jobs-atom
 * @internal
 */
export const jobsAtom = runtime.atom(fetchJobs);

export const useJobs = (): readonly Job[] =>
  AsyncResult.getOrElse(useAtomValue(jobsAtom), Arr.empty);

export const latestJobOf =
  (songId: string) =>
  (jobs: readonly Job[]): Option.Option<Job> =>
    Arr.findFirst(jobs, (job) => job.songId === songId);
