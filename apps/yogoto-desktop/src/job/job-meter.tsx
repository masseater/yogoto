import type { ReactNode } from "react";
import type { Job } from "yogoto-protocol";

/** @hime5 yogoto-desktop.job.meter-max */
const WHOLE = 1;

export const JobMeter = ({ job }: Readonly<{ job: Job }>): ReactNode => {
  if (job.state !== "running") {
    return false;
  }
  return (
    <progress
      aria-label={job.label}
      className="accent-foreground h-1 w-24"
      max={WHOLE}
      value={job.progress}
    />
  );
};
