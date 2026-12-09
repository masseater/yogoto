import { layerGlobal } from "@effect/opentelemetry/OtelTracer";
import { Layer } from "effect";
import { FetchHttpClient } from "effect/http";
import { Atom } from "effect/reactivity";

/**
 * @hime5 yogoto-desktop.runtime.atom-runtime
 * @internal
 */
export const runtime = Atom.runtime(Layer.mergeAll(FetchHttpClient.layer, layerGlobal));
