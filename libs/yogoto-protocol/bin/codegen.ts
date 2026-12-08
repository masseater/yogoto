import { runMain } from "@r_masseater/masseater-utils/node-main";

import { codegen } from "#/generate-protocol/index.ts";

runMain("codegen")(codegen);
