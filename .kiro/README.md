# EasyMD project context for Kiro

Prepared on **2026-11-02** from the existing EasyMD repository at commit
`a5e22f3d1e906207e1eedacc29fa1498d33b3443` (version 1.0.4).

## Origin and status

These documents were prepared with **Codex**, after the application had already
been implemented. They describe the current codebase and provide context for
future work in Kiro. They are not Kiro session exports, historical chat logs, or
evidence that the existing application was developed through these specs.

The project owner reports having used Kiro for writing project code. No original
Kiro conversations or execution records were available when these documents were
prepared. No use of hooks, custom agents, MCP, powers, or spec-driven development
is asserted here.

The baseline spec is a retrospective description, not a backdated implementation
plan. Its task checkboxes are deliberately unchecked: they track verification
that has not been performed as part of this documentation work.

## Contents

| Path | Purpose |
| --- | --- |
| [steering/product.md](steering/product.md) | Product purpose, supported workflows, and boundaries |
| [steering/tech.md](steering/tech.md) | Runtime, dependencies, commands, and engineering constraints |
| [steering/structure.md](steering/structure.md) | Source layout and locations for changes |
| [specs/easymd-baseline/requirements.md](specs/easymd-baseline/requirements.md) | Testable description of the existing product |
| [specs/easymd-baseline/design.md](specs/easymd-baseline/design.md) | Architecture observed in the implementation |
| [specs/easymd-baseline/tasks.md](specs/easymd-baseline/tasks.md) | Pending baseline verification work |
| [records/2026-11-02-documentation-setup.md](records/2026-11-02-documentation-setup.md) | Record of this documentation change and its limits |
| [records/2026-12-03-markdown-performance.md](records/2026-12-03-markdown-performance.md) | Preview and outline performance change with measurements |
| [records/2026-12-03-editor-bugfixes.md](records/2026-12-03-editor-bugfixes.md) | Toolbar, shortcut, directory search and save-queue fixes |

## Using this context

1. Open the EasyMD repository root in Kiro. Review the steering files against the
   current source before starting a task.
2. Use the baseline documents as context. For a new feature, create a separate
   spec that states the change rather than treating the existing code as new work.
3. Execute a real, bounded development or verification task. Keep the resulting
   diff and actual command output; record the tool used, date, scope, and result.
4. Update task status only after the corresponding work has actually completed.
   Distinguish a passing check from a skipped, failed, or blocked check.
5. Redact credentials and personal document contents before publishing any logs.

The `records/` folder is a project documentation convention, not an automatically
generated Kiro audit trail. Merely adding this directory does not establish
hackathon eligibility or replace the required demonstration video.

## References

- [Kiro steering documentation](https://kiro.dev/docs/steering/)
- [Kiro feature specs documentation](https://kiro.dev/docs/specs/feature-specs/)
- [EasyMD README](../README.md)
- [Asset provenance](../assets/ASSET_SOURCES.md)

