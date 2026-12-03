# EasyMD baseline design

**Status:** as-built documentation prepared with Codex on 2026-11-02. It records
the inspected code structure, not a historical Kiro design session. See
[provenance](../../README.md).

## Runtime surfaces

The React application is shared between a static browser deployment, a local
browser/PWA service, and the Electron macOS application. Each surface has a
different storage boundary:

- A static deployment keeps its drafts/preferences in the current browser and
  supports explicit import/export.
- The local service provides a fixed document workspace using the existing
  file-handle adapter.
- Electron starts that service for the desktop app and exposes restricted native
  operations through preload bridges.

## Components and responsibilities

`src/App.tsx` coordinates documents, folders, selected mode, theme, save state,
workspace connection, native open requests, and export actions. Editor, preview,
outline, file tree, settings, and export UI live in `src/components/`.

`src/utils/documents.ts` handles serialized document/folder data. Browser file
handles are persisted through `documentStorage.ts`. `desktopWorkspace.ts`
provides local-service-backed handles, while `fileSaveQueue.ts` coordinates saves.
The existing `icloudSync.ts` abstraction is used for directory/file-handle
operations; its name must not be taken to mean that every deployment uses iCloud.

## Local document operations

The service in `scripts/desktop-server.mjs` is responsible for validating paths,
file types, size limits, version tokens, and requests before operating within its
configured root. It rejects escaping paths and link-based aliases. Version checks
and atomic replacement protect saves; creation and rename avoid overwriting an
existing destination. Deletion uses a workspace trash entry with metadata, and
restoration refuses to replace an existing target.

Normal ports are 5173 for the installed browser/PWA service, 5174 for development,
and 17583 for the Electron application. Authentication is a local session-token
mechanism, not an application account system.

The existing source documents a 2 MiB file limit, 32 MiB listing limit, maximum
depth of 16, and maximum 2000 entries per folder. Treat these as validation
boundaries and test both accepted and rejected cases before modifying them.

## Rendering and external resources

`markdown.ts` combines Marked, Highlight.js, and KaTeX, then applies DOMPurify and
the shared attribute/resource policy. Mermaid blocks are rendered through
`diagrams.ts`; jobs are serialized because Mermaid has shared configuration.
Diagram SVG is sanitized before insertion.

`previewPrivacy.ts` defines sandbox and resource behavior. `fileSystem.ts`,
`previewWindow.ts`, and the preview/export components reuse those rules. A change
to one surface must account for the others rather than leaving print, clipboard,
or a detached window with a weaker policy.

Raw source exports are different from rendered previews: a user who opens an
exported HTML source file in another program is outside the application's preview
permission boundary. Documentation must retain this distinction.

## Desktop integration

`desktop/main.cjs` creates the application, starts the local service, and handles
native menus and document-open requests. `open-documents.cjs` handles the relevant
open/import behavior. `security.cjs` centralizes renderer and navigation policy.
The application renderer has context isolation and sandboxing enabled, with Node
integration disabled. Native access goes through the existing restricted bridges.

## Verification map

| Requirements | Existing verification locations to inspect/run |
| --- | --- |
| R1 | `tests/rendering.test.mjs`, `tests/rendering.browser.html`, `tests/editor.browser.html` |
| R2–R3 | `tests/desktop-server.test.mjs`, `tests/desktop-workspace.test.mjs`, `tests/sync.test.mjs`, `tests/sync-workspace-lock.test.mjs` |
| R4 | `tests/privacy.browser.html`, `tests/desktop-preload.test.mjs`, `tests/desktop-shell.test.mjs` |
| R5 | `tests/license-release.test.mjs`, `tests/app-icon.test.mjs`, `.github/MACOS_RELEASE.md` |
| R6 | `tests/pwa.test.mjs`, `public/sw.js`, `vite.config.ts` |

These references identify relevant checks. No test result is asserted by this
design document; actual executions belong in a dated verification record.

