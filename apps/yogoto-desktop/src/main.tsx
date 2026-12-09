import { RegistryProvider } from "@effect/atom-react";
import { startScreenTelemetry } from "@r_masseater/masseater-utils/desktop-shell/telemetry";
import { followColorScheme } from "@r_masseater/masseater-utils/ui/color-scheme";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { LibraryPage } from "#/library/index.ts";

startScreenTelemetry("yogoto-screen");

followColorScheme();

/** @hime5 yogoto-desktop.app.mount-root */
const root = document.querySelector("#root");

if (root !== null) {
  createRoot(root).render(
    <StrictMode>
      <RegistryProvider>
        <LibraryPage />
      </RegistryProvider>
    </StrictMode>,
  );
}
