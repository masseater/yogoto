import type { ReactNode } from "react";

import { percent, shareOf } from "#/lib/index.ts";

import { usePlayback } from "./playback.ts";

export const Playhead = ({ duration }: Readonly<{ duration: number }>): ReactNode => {
  const at = percent(shareOf(duration)(usePlayback().position));
  return (
    <line
      x1={at}
      x2={at}
      y1="0"
      y2="100%"
      className="stroke-foreground"
      vectorEffect="non-scaling-stroke"
    />
  );
};
