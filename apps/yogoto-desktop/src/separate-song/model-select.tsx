import { useAtomSet } from "@effect/atom-react";
import { Array as Arr, Option, pipe } from "effect";
import { useCallback } from "react";
import type { ChangeEvent, ReactNode } from "react";
import type { ModelInfo } from "yogoto-protocol";

import { LABELS } from "#/config/index.ts";

import { chosenModelAtom } from "./separate.ts";

export const ModelSelect = ({
  models,
  model,
}: Readonly<{ models: readonly ModelInfo[]; model: string }>): ReactNode => {
  const choose = useAtomSet(chosenModelAtom);
  const handleChange = useCallback(
    (event: ChangeEvent<HTMLSelectElement>) => {
      choose(Option.some(event.currentTarget.value));
    },
    [choose],
  );
  return (
    <select
      value={model}
      onChange={handleChange}
      aria-label={LABELS.model}
      className="bg-background rounded-md border px-2 py-1.5 text-sm"
    >
      {pipe(
        models,
        Arr.map((info) => (
          <option key={info.id} value={info.id}>
            {info.label}
          </option>
        )),
      )}
    </select>
  );
};
