# Markdown preview and outline performance

On 2026-12-03, the project owner requested an EasyMD optimization using Kiro CLI.
The starting revision was `ae4c3a53ff9964f7549274e5766bd18704353bd5`.

## Changes

- Kiro CLI 3.8.1 reviewed the editing path in a read-only chat. In a second
  `kiro-cli chat --no-interactive` session, Kiro edited `src/components/PreviewArea.tsx`
  so that only HTML mode prepares an iframe document. Switching modes with the
  same text now recomputes that value for the newly selected mode.
- Codex changed the shared heading allocator in `src/utils/markdown.ts` to
  remember the next suffix for each occupied ID. Repeated headings skip previously
  assigned suffixes while retaining their original anchors in the outline and preview.
- Codex added regressions for collisions between authored and generated suffixes
  in `tests/rendering.test.mjs` and same-content preview mode switches in
  `tests/rendering.browser.html`.

## Verification

Checks used Node.js 24.22.1, pnpm 10.20.0 and temporary browser data.

| Check | Result |
| --- | --- |
| `pnpm test` before changes | 136 passed, 1 optional macOS bundle icon test skipped |
| `EASYMD_TEST_APP_BUNDLE="$PWD/release/mac-arm64/EasyMD.app" pnpm test` after changes | 138 passed, including the icon comparison against the existing arm64 bundle |
| `pnpm build` | Passed. Vite reported minified chunks larger than 500 kB. |
| Chrome regression pages served by Vite | Rendering 9/9, editor 12/12, privacy 15/15 |

Chrome function coverage counted 10 calls to `createPreviewDocument` during
10 consecutive Markdown edits with the original preview logic, and zero after
the change. Switching the same text to HTML produced one call, followed by
one call for each of 10 HTML edits.

Using the project's Node test loader, `extractToc('# Section\n'.repeat(4000))`
was timed after two warm-up calls. Across seven timed calls per revision, the
median fell from 380.62 ms to 52.01 ms. Both versions returned 4,000 headings
ending in `section-3999`. This measures outline extraction on a synthetic document.
