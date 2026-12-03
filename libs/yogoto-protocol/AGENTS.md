# yogoto-protocol

This workspace holds the types exchanged between the yogoto screens and its Tauri side, and the shape of `song.json` in each song folder. `vp run codegen` generates the Rust types of the app from here, and `codegen:check` fails when they are stale.
