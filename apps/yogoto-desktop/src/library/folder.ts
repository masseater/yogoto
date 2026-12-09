import { Atom } from "effect/reactivity";

import { folderOf } from "#/api/index.ts";
import { runtime } from "#/lib/index.ts";

/** @internal */
export const folderAtom = Atom.family((id: string) => runtime.atom(folderOf(id)));
