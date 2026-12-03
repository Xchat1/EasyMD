# EasyMD baseline requirements

**Status:** retrospective draft prepared with Codex on 2026-11-02 from the existing
1.0.4 codebase. This was not the original development plan. See
[provenance](../../README.md). Requirements describe intended baseline behavior;
their presence is not evidence that the corresponding checks have passed.

## R1 — Editing and preview

As a document author, I want to edit supported formats and inspect the result.

1. WHEN a user selects Markdown, HTML, or plain-text mode, THE SYSTEM SHALL provide
   the corresponding editing workflow.
2. WHEN Markdown source changes, THE SYSTEM SHALL update the rendered preview and
   support GFM tables/task lists, highlighted code, KaTeX math, and supported Mermaid diagrams.
3. WHEN a user edits HTML, THE SYSTEM SHALL provide isolated preview and desktop,
   phone, and tablet viewport options.
4. WHEN a user selects a Markdown heading in the outline, THE SYSTEM SHALL navigate
   to the relevant document location.

## R2 — Desktop workspace and import

As a Mac user, I want predictable local storage without losing the original file.

1. WHEN the desktop workspace is available, THE SYSTEM SHALL load documents from
   the configured workspace and save accepted edits locally.
2. WHEN an external document outside the workspace is opened, THE SYSTEM SHALL
   import it as a separate workspace copy and communicate its save location.
3. WHEN a destination already exists during import, create, or rename, THE SYSTEM
   SHALL preserve the existing destination instead of silently replacing it.
4. WHEN an operation exceeds the existing document/path/listing limits, THE SYSTEM
   SHALL reject it with an actionable error.

## R3 — Conflicts, recovery, and concurrent windows

1. WHEN a file's version no longer matches a pending save, THE SYSTEM SHALL report
   the conflict and preserve the user's draft.
2. WHEN a user deletes a workspace entry, THE SYSTEM SHALL use the workspace trash
   mechanism instead of immediately deleting the entry permanently.
3. WHEN another editing window holds the supported Web Locks writer lease,
   THE SYSTEM SHALL keep the additional window read-only.
4. WHEN the local service is unavailable, THE SYSTEM SHALL retain the browser draft
   and communicate the workspace error.

## R4 — Preview privacy

1. WHILE a document has no network permission, THE SYSTEM SHALL block passive
   external resources in preview and disable HTML scripts and form submission.
2. WHEN a user grants a document temporary network permission, THE SYSTEM SHALL
   scope the grant to that document for the current application session.
3. WHEN permission is revoked or the document is closed/deleted, THE SYSTEM SHALL
   revoke the associated preview work through its existing lifecycle controls.
4. WHEN the user prints, opens an independent preview, copies formatted content, or
   exports rendered Markdown HTML, THE SYSTEM SHALL apply the relevant document's
   resource policy through the shared helpers.

## R5 — Export and distribution

1. WHEN a user exports raw Markdown, HTML, or TXT, THE SYSTEM SHALL preserve the
   document source in the selected file format.
2. WHEN a user selects PDF export, THE SYSTEM SHALL invoke the supported print/PDF workflow.
3. WHEN a user copies formatted content, THE SYSTEM SHALL use the existing
   sanitization/resource policy and report errors rather than claim success on failure.
4. WHEN macOS preview artifacts are distributed, THE SYSTEM SHALL retain project
   and third-party notices and accurately state their signing/notarization status.

## R6 — Browser deployment boundary

1. WHEN running as a static web deployment without the local service, THE SYSTEM
   SHALL offer browser drafts/import/export without claiming fixed-directory access.
2. WHEN offline caching has completed, THE SYSTEM SHALL make the packaged app
   resources available offline; local workspace access SHALL still require the
   local service, and remote document resources SHALL remain outside that guarantee.

