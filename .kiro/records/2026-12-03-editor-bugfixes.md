# Editor and saving bug fixes

On 2026-12-03, Kiro CLI 3.8.1 and Codex investigated editing, preview,
directory search and saving on the EasyMD working tree at `ae4c3a53ff99`,
including the earlier Markdown performance changes.

| Reproduction | Change and verification |
| --- | --- |
| Click H1 inside a paragraph, quote two selected lines, or insert a divider in the middle of a sentence. The old toolbar inserted literal markers inside text or produced a Setext heading. | Kiro identified the cause and implemented block commands in `EditorToolbar.tsx` and `markdownBlocks.ts`. Codex connected the commands to the editor and refined selection, whitespace and fence handling. A real-browser toolbar fixture went from 2/10 to 10/10. |
| Press ⌘B in preview-only mode or ⌘I while preferences are open. The app could save a formatting placeholder in the background document. | Codex moved the Markdown keys into the editable CodeMirror instance and disabled them while dialogs are open. Verified the three formatting shortcuts in the editor and checked that preview and modal interactions preserve the draft. |
| Paste a directory search with spaces around the file name. Matching draft and disk files disappear even though their names match. | Kiro normalized the query in `DirectoryTree.tsx`. Codex verified matching in both tree modes, including nested files and names with internal spaces. |
| Queue a new edit while an older write is in flight, then make the older write fail before the next save timer fires. A flush could return failure with the new edit still pending. | Codex fixed `FileSaveQueue.flush` to drain the newest pending edit before reporting the outcome. Tests exercise both orders of debounce expiry and write failure. |

## Verification

- `EASYMD_TEST_APP_BUNDLE="$PWD/release/mac-arm64/EasyMD.app" pnpm test` passed all 150 tests. The optional icon check used an existing app bundle.
- The three Chrome regression pages passed all 37 cases with isolated browser data. Rendering passed 9, editor passed 13 and privacy passed 15.
- `pnpm build` passed. Vite reported minified chunks larger than 500 kB.
- `pnpm desktop:smoke` passed against the updated production build using the smoke runner's temporary document directory and profile.
