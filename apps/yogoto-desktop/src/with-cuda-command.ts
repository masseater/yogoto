import { runMainWith } from "@r_masseater/masseater-utils/node-main";
import { Effect } from "effect";
import { Argument, Command, Flag } from "effect/cli";
import { Digest } from "effect/crypto";

import { withCuda } from "#/fetch-cuda/index.ts";

/** @hime5 yogoto-desktop.with-cuda.min-command-args */
const AT_LEAST_ONE = 1;

/** @hime5 yogoto-desktop.with-cuda.command */
const command = Command.make(
  "with-cuda",
  {
    version: Flag.String("version"),
    computeCap: Flag.String("compute-cap"),
    msvc: Flag.String("msvc").pipe(Flag.optional),
    runtime: Flag.String("runtime").pipe(Flag.optional),
    command: Argument.String("command").pipe(Argument.atLeast(AT_LEAST_ONE)),
  },
  (options) => withCuda(options).pipe(Effect.asVoid),
);

export const runWithCuda = (): void => {
  command.pipe(
    Command.run({ version: "0.0.0" }),
    runMainWith({ serviceName: "with-cuda", services: Digest.layerWebCrypto }),
  );
};
