import type { ReactNode } from "react";
import type { Song } from "yogoto-protocol";

import { SongFacts } from "#/entities/song/index.ts";

import { SongHeading } from "./song-heading.tsx";

export const SongTitle = ({ song }: Readonly<{ song: Song }>): ReactNode => (
  <div className="flex min-w-0 flex-wrap items-center gap-4">
    <SongHeading song={song} />
    <SongFacts song={song} />
  </div>
);
