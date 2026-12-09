import {
  bundleCollect,
  tauriAppConfig,
  tauriAppTasks,
  tauriCargoTest,
  tauriReleaseTasks,
} from "@r_masseater/masseater-utils/desktop-shell/vite";
import { cargoInputs } from "@r_masseater/msch/cargo-inputs";
import { Option } from "effect";
import { defineConfig } from "vite-plus";

/** @hime5 yogoto-desktop.vite.crate */
const crate = {
  crate: "yogoto",
  input: await cargoInputs({ directory: import.meta.dirname }),
};

export default defineConfig({
  msch: {
    dependencies: {
      "Browsers are auto-instrumented only by the official OpenTelemetry Browser SDK": {
        use: ["instrumentation"],
      },
    },
  },
  ...tauriAppConfig({ devPort: 1460, viewport: Option.none() }),
  run: {
    tasks: {
      ...tauriAppTasks(),
      "cargo-test": tauriCargoTest(crate),
      verify: { command: [], dependsOn: ["screen"] },
      ...tauriReleaseTasks(),
      "release:windows": {
        command: `node bin/with-cuda.ts --version 13.4.3 --compute-cap 80 --msvc 14.44 --runtime src-tauri/cuda -- tauri build --features cuda --config src-tauri/tauri.release.conf.json --bundles nsis && ${bundleCollect(["nsis"])}`,
        cache: false,
      },
    },
  },
});
