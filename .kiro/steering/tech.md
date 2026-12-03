---
inclusion: always
---

# EasyMD technical context

This guidance documents the existing implementation. See [provenance](../README.md).

## Stack

- React 19 and TypeScript, built with Vite 6 and Tailwind CSS 3.
- CodeMirror 6 for editing; Marked, DOMPurify, Highlight.js, KaTeX, and Mermaid for rendering.
- Electron for the standalone macOS application.
- Node.js core modules for the local document service.
- Node.js >= 22.15 and pnpm 10.20.0 as declared in `package.json`;
  the README recommends Node.js 24 for desktop packaging.

Consult `package.json` and `pnpm-lock.yaml` for exact dependency versions.

## Commands

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm test
pnpm build
pnpm desktop:run
pnpm desktop:package
```

Run only commands relevant to the change. These are documented commands, not
claims that they were run while writing this file. Browser regressions live in
`tests/*.browser.html`; Node regressions use the repository's test loader.

## Constraints to preserve

- Development normally uses loopback port 5174; the installed browser/PWA service
  uses 5173; the Electron app uses 17583. Do not collide with an installed service.
- Keep TypeScript types and the existing React component/utility organization.
- Keep the local file API on loopback with its existing Host, Origin, request
  metadata, client-header, session-token, and path validation checks.
- Preserve version checks, atomic writes, and non-overwriting create/rename/import behavior.
- Preserve the 2 MiB document limit and existing listing, depth, and entry limits.
- Preserve Electron's sandbox, context isolation, and disabled Node integration
  in application renderers. Keep native operations behind the existing narrow bridge.
- Route previews, independent windows, printing, and formatted copying through
  the existing privacy and sanitization helpers.
- Keep original and third-party license notices in distribution artifacts.

Use temporary workspaces and demonstration documents for verification. Do not
use the owner's real document directory as a test fixture.

