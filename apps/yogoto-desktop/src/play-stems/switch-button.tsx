import { Array as Arr } from "effect";
import { useCallback } from "react";
import type { ReactNode } from "react";

import { LABELS } from "#/config/index.ts";

import { useMix, useSwitch } from "./mix.ts";
import type { Switch } from "./mix.ts";

const TEXT: Readonly<Record<Switch, Readonly<{ mark: string; name: string }>>> = {
  soloed: { mark: LABELS.solo, name: LABELS.soloOf },
  muted: { mark: LABELS.mute, name: LABELS.muteOf },
};

export const SwitchButton = ({
  stem,
  which,
}: Readonly<{ stem: string; which: Switch }>): ReactNode => {
  const mix = useMix();
  const flip = useSwitch(which);
  const handleClick = useCallback(() => {
    flip(stem);
  }, [flip, stem]);
  return (
    <button
      type="button"
      aria-pressed={Arr.contains(mix[which], stem)}
      aria-label={`${stem} ${TEXT[which].name}`}
      onClick={handleClick}
      className="aria-pressed:bg-foreground aria-pressed:text-background size-8 rounded-md border text-xs"
    >
      {TEXT[which].mark}
    </button>
  );
};
