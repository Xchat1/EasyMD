---
inclusion: always
---

# EasyMD product context

This is current project guidance. See [document provenance](../README.md).

EasyMD is a local-first Markdown, HTML, and plain-text editor for macOS and
desktop browsers. It serves people writing technical notes, preparing documents,
or prototyping small HTML pages in one workspace.

## Core workflows

- Edit source and inspect a live preview in a split layout.
- Render GFM tables and task lists, code highlighting, KaTeX math, and Mermaid diagrams.
- Organize documents in a file tree and navigate Markdown headings in an outline.
- Preview HTML at desktop, phone, and tablet viewport sizes.
- Export Markdown, HTML, or TXT; print/save as PDF; copy source or formatted content.
- In the macOS app, open existing documents and save workspace changes locally.

## Product boundaries

- Keep the existing Chinese interface coherent. English onboarding is a future
  improvement, not a feature already provided throughout the application.
- A static web deployment offers browser drafts, import, and export. It does not
  have the desktop app's local directory API.
- Default desktop storage is the EasyMD folder in Documents. iCloud is an explicit
  configuration option or an existing macOS setting; do not describe it as an
  application-operated synchronization service.
- Block passive external resources in previews by default. A document's temporary
  network permission must not become an application-wide permission.
- Do not introduce an account requirement, document upload, analytics, or advertising
  as an incidental part of an editing feature.
- The macOS preview is ad-hoc signed and unnotarized. Preserve accurate release wording.

## Change priorities

Prefer dependable saving, recoverable operations, clear import locations, and
consistent preview/export behavior. Preserve users' original files and drafts
when an operation fails or a conflict is detected.

