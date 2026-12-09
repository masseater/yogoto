import { Effect } from "effect";
import { AtomRegistry } from "effect/reactivity";

import { analyzeSong } from "#/api/index.ts";
import { jobsAtom } from "#/job/index.ts";
import { runtime } from "#/lib/index.ts";

/**
 * @hime5 yogoto-desktop.analyze-song.analyze-atom
 * @internal
 */
export const analyzeAtom = runtime.fn(
  Effect.fnUntraced(function* analyze(songId: string) {
    yield* analyzeSong(songId);
    const registry = yield* AtomRegistry.AtomRegistry;
    registry.refresh(jobsAtom);
  }),
);
