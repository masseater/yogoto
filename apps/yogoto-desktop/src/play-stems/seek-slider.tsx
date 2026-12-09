import { clock } from "@r_masseater/masseater-utils/desktop-shell/media-notes";
import { useCallback } from "react";
import type { ChangeEvent, ReactNode } from "react";

import { LABELS } from "#/config/index.ts";

import { useControls, usePlayback } from "./playback.ts";
import type { Deck } from "./playback.ts";

/** @hime5 yogoto-desktop.play-stems.seek-slider.step-seconds */
const STEP = 0.01;

/** @hime5 yogoto-desktop.play-stems.seek-slider.start-seconds */
const START = 0;

export const SeekSlider = ({ stem, deck }: Readonly<{ stem: string; deck: Deck }>): ReactNode => {
  const { position } = usePlayback();
  const { seek } = useControls(deck);
  const handleChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      seek(Number(event.currentTarget.value));
    },
    [seek],
  );
  return (
    <input
      type="range"
      min={START}
      max={deck.duration}
      step={STEP}
      value={position}
      onChange={handleChange}
      aria-label={`${stem} ${LABELS.seek}`}
      aria-valuetext={`${clock(position)}${LABELS.separator}${clock(deck.duration)}`}
      className="absolute inset-0 cursor-pointer opacity-0"
    />
  );
};
