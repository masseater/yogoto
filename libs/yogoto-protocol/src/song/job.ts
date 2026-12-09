import { Schema } from "effect";

/** @hime5 yogoto-protocol.job.model-info */
export const ModelInfoSchema = Schema.Struct({
  id: Schema.String,
  label: Schema.String,
  stems: Schema.Array(Schema.String),
}).annotate({ identifier: "ModelInfo" });

/** @hime5 yogoto-protocol.job.kind */
export const JobKindSchema = Schema.Literals(["import", "separate", "analyze"]).annotate({
  identifier: "JobKind",
});

/** @hime5 yogoto-protocol.job.state */
export const JobStateSchema = Schema.Literals(["queued", "running", "done", "failed"]).annotate({
  identifier: "JobState",
});

/** @hime5 yogoto-protocol.job.job */
export const JobSchema = Schema.Struct({
  id: Schema.String,
  kind: JobKindSchema,
  label: Schema.String,
  songId: Schema.NullOr(Schema.String),
  state: JobStateSchema,
  progress: Schema.Finite,
  message: Schema.String,
  startedAt: Schema.Int,
}).annotate({ identifier: "Job" });

/** @hime5 yogoto-protocol.job.import-request */
export const ImportRequestSchema = Schema.Struct({
  location: Schema.String,
  models: Schema.Array(Schema.String),
}).annotate({ identifier: "ImportRequest" });

/** @hime5 yogoto-protocol.job.analyze-request */
export const AnalyzeRequestSchema = Schema.Struct({
  songId: Schema.String,
}).annotate({ identifier: "AnalyzeRequest" });

/** @hime5 yogoto-protocol.job.separate-request */
export const SeparateRequestSchema = Schema.Struct({
  songId: Schema.String,
  model: Schema.String,
}).annotate({ identifier: "SeparateRequest" });

export type ModelInfo = typeof ModelInfoSchema.Type;

export type JobKind = typeof JobKindSchema.Type;

export type JobState = typeof JobStateSchema.Type;

export type Job = typeof JobSchema.Type;

export type ImportRequest = typeof ImportRequestSchema.Type;

export type AnalyzeRequest = typeof AnalyzeRequestSchema.Type;

export type SeparateRequest = typeof SeparateRequestSchema.Type;
