import { Option } from "effect";
import type { ReactNode } from "react";
import type { Song } from "yogoto-protocol";

import { LABELS } from "#/config/index.ts";

import { FactChip } from "./fact-chip.tsx";
import { factsOf } from "./facts.ts";
import type { Facts } from "./facts.ts";

const nothing = (): ReactNode => false;

const chips = ({ bpm, key, meter }: Facts): ReactNode => (
  <div className="flex gap-2">
    <FactChip text={`${LABELS.bpm} ${bpm}`} />
    <FactChip text={`${LABELS.key} ${key}`} />
    <FactChip text={meter} />
  </div>
);

export const SongFacts = ({ song }: Readonly<{ song: Song }>): ReactNode =>
  Option.match(factsOf(song), { onNone: nothing, onSome: chips });
