# EasyMD baseline verification tasks

**Status:** pending verification plan prepared with Codex on 2026-11-02. This is
not a record of Kiro having implemented or tested the existing application.
See [provenance](../../README.md).

All execution items remain unchecked. Run tasks against temporary/sample
documents, and record actual outcomes before marking them complete.

- [ ] 1. Review the baseline against the current repository
  - Confirm `requirements.md` and `design.md` match the current source.
  - Record the exact commit and the actual Kiro product/version being used.
  - Identify missing requirements or checks without inventing past work.
  - _Requirements: R1–R6_

- [ ] 2. Run the existing Node regression suite and production build
  - Use the package manager and runtime declared in `package.json`.
  - Run `pnpm test` and `pnpm build` in an environment that permits loopback listeners.
  - Save command output, exit status, environment, and date in a new verification record.
  - Mark blocked/skipped commands accurately; do not treat them as passed checks.
  - _Requirements: R1–R6_

- [ ] 3. Verify document editing and preview with sample content
  - Exercise Markdown headings, tables, code, math, Mermaid, HTML, and plain text.
  - Inspect outline navigation and desktop/phone/tablet HTML previews.
  - Use the existing rendering/editor browser regression pages where appropriate.
  - _Requirements: R1_

- [ ] 4. Verify storage, imports, conflicts, and recovery in a temporary workspace
  - Check an existing workspace file and an external imported copy.
  - Check a conflicting save and a pre-existing destination without overwriting either.
  - Check the supported trash/restore operation and concurrent-window behavior.
  - _Requirements: R2, R3_

- [ ] 5. Verify preview and export privacy boundaries
  - Check default external-resource blocking with local test fixtures.
  - Exercise temporary per-document grants, revocation, and detached previews.
  - Inspect formatted copying, printing, and rendered HTML export.
  - _Requirements: R4, R5_

- [ ] 6. Review distribution and submission materials
  - Confirm source instructions and actual release artifacts agree.
  - Keep signing/notarization and offline/browser limitations explicit.
  - Prepare a real demonstration video and review the public repository contents.
  - Preserve the provenance of these newly prepared documents when describing Kiro use.
  - _Requirements: R5, R6_

