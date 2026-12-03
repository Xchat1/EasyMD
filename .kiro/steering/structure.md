---
inclusion: always
---

# EasyMD source layout

This describes the inspected repository, not a proposed rewrite. See
[document provenance](../README.md).

| Location | Responsibility |
| --- | --- |
| `src/App.tsx` | Document state, workspace connection, editing and export coordination |
| `src/components/` | Editor, preview, directory tree, outline, export, settings, dialogs |
| `src/context/DialogContext.tsx` | Shared confirmation, prompt, and toast behavior |
| `src/hooks/useWorkspaceLock.ts` | React integration for the writer/reader workspace lock |
| `src/utils/documents.ts` | Document/folder parsing and serialization |
| `src/utils/desktopWorkspace.ts` | Local service session and file-handle adapter |
| `src/utils/fileSaveQueue.ts` | Save sequencing and status handling |
| `src/utils/documentStorage.ts` | IndexedDB-backed persisted file handles |
| `src/utils/icloudSync.ts` | Existing directory/file-handle operations; retain the current adapter boundaries |
| `src/utils/markdownBlocks.ts` | Toolbar block commands (headings, quote, task, rule, table, code, math, Mermaid) applied to the CodeMirror view |
| `src/utils/markdown.ts` | Markdown parsing, math, sanitization, outline and statistics |
| `src/utils/diagrams.ts` | Serialized Mermaid rendering and SVG sanitization |
| `src/utils/previewPrivacy.ts` | Preview sandbox and external-resource policy |
| `src/utils/fileSystem.ts` | Import, download, print and copy operations |
| `src/utils/previewWindow.ts` | Independent preview lifecycle |
| `src/utils/documentLimits.ts` | Shared document-size limit |
| `src/types/` | Document and desktop bridge types |
| `scripts/desktop-server.mjs` | Local document service, validation, conflict checks and trash |
| `scripts/` | Install, package, icon and license tooling |
| `desktop/` | Electron main process, preload bridges, open-document handling and security policy |
| `public/` | PWA manifest, service worker and distributed icons |
| `assets/` | Icon sources, provenance and screenshots using sample documents |
| `tests/` | Node tests and browser regression pages |
| `.github/` | macOS release workflow, verification helpers and release documentation |

Keep rendering policy in shared utilities instead of reimplementing it separately
in each UI component. Keep file-system validation on the service/native side as
well as any useful client validation. Extend the most relevant existing regression
suite when changing observable behavior.

