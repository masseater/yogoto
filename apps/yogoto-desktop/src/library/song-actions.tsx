import type { ReactNode } from "react";
import type { ModelInfo } from "yogoto-protocol";

import { AnalyzeButton } from "#/analyze-song/index.ts";
import { SeparateMenu } from "#/separate-song/index.ts";

export const SongActions = ({
  songId,
  models,
}: Readonly<{ songId: string; models: readonly ModelInfo[] }>): ReactNode => (
  <div className="flex items-center gap-2">
    <AnalyzeButton songId={songId} />
    <SeparateMenu songId={songId} models={models} />
  </div>
);
