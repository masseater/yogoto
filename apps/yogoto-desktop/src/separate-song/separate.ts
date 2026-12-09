import { Array as Arr, Effect, Option, pipe } from "effect";
import { Atom, AtomRegistry } from "effect/reactivity";
import type { ModelInfo } from "yogoto-protocol";

import { separateSong } from "#/api/index.ts";
import { jobsAtom } from "#/job/index.ts";
import { runtime } from "#/lib/index.ts";

/** @hime5 yogoto-desktop.separate-song.order */
export type SeparateOrder = Readonly<{ songId: string; model: string }>;

/**
 * @hime5 yogoto-desktop.separate-song.chosen-model-atom
 * @internal
 */
export const chosenModelAtom = Atom.make(Option.none<string>());

export const modelOf =
  (models: readonly ModelInfo[]) =>
  (chosen: Option.Option<string>): string =>
    pipe(
      chosen,
      Option.orElse(() => Option.map(Arr.head(models), (model) => model.id)),
      Option.getOrElse(() => ""),
    );

/**
 * @hime5 yogoto-desktop.separate-song.separate-atom
 * @internal
 */
export const separateAtom = runtime.fn(
  Effect.fnUntraced(function* separate({ songId, model }: SeparateOrder) {
    yield* separateSong(model)(songId);
    const registry = yield* AtomRegistry.AtomRegistry;
    registry.refresh(jobsAtom);
  }),
);
