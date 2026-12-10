# Repository rules the template does not carry

The `template/` files already hold the routing, recording rules, document formats, plan and step contracts, and the Git workflow. This file holds only the remaining rules the installer must merge into the indicated target files. Write them in Korean, like the rest of the skeleton. Installed repositories contain the rules themselves, never a link to this file.

## Root `AGENTS.md`

- Instructions apply repository-wide unless a nested instruction narrows its scope. Keep the app's own architecture, commands, security and deployment boundaries here.
- Before work, also read `docs/memory/prd/PROJECT.md` and the relevant feature PRD. For debugging, read the related issue records and the ADRs that apply. Do not read the whole archive.
- Do not require a plan merely to manufacture commits for small changes.

## `docs/memory/AGENTS.md`

Make the reading rules match this table. `prd/`, `adr/` and `issues/` are relative to `docs/memory/`; the Markdown link to the plans router is `../plans/AGENTS.md`.

| Task | Read |
|---|---|
| Project question | `prd/AGENTS.md`, `prd/PROJECT.md`, relevant PRD |
| Feature/code change | PRD context plus `adr/AGENTS.md` and relevant ADRs |
| Bug/incident | PRD context plus `issues/AGENTS.md`, related issues and applicable ADRs |
| Deployment/architecture | PRD context plus relevant ADRs |
| Plan execution | `docs/plans/AGENTS.md` and the selected step's `Read First` |

## `docs/memory/prd/AGENTS.md`

- Search by scope and content before creating a feature PRD. Do not create session or revision duplicates, and do not change a PRD's date on each revision.
- Keep migrated PRD basenames, including dated or numbered names. Git holds revision history; dated plans hold execution history.
- PRDs state what and why and the current requirements, not completion diaries.
- Section content: Background names affected users/systems and present limits. Goals are outcomes with success criteria. Requirements are verifiable (behaviour, policy, constraints, boundaries, exceptions). Current State separates planned from implemented. References are valid links.

## `docs/memory/prd/DESIGN.md`

Never put feature-specific navigation or tab order, component placement, button copy, field visibility, screen flows, domain permissions or data-model rules here, and never Current State, screenshots, test results or verification history. Those belong to the feature PRD, ADRs or plans.

## `docs/memory/adr/AGENTS.md`

- Record confirmed architectural decisions, cross-cutting rules, major dependencies and expensive-to-reverse choices.
- A changed accepted decision gets a new accepted ADR; set the old one to `Deprecated` or `Superseded` with a link to its replacement.

## `docs/memory/issues/AGENTS.md`

- Order indexes and accumulated records newest first.
- Never invent root causes or claim checks that did not run.

## `docs/plans/AGENTS.md`

- Overall plan status is `completed` only when every step is `completed`; keep real blockers and failures visible.
- Step `Read First` for UI work: the app's `DESIGN.md`, the feature PRD's `User Experience` and linked designs. Step `Task` for UI work: settle core screen structure and actions before implementation.
- Step `Update On Completion` also records the verification actually run and what was observed, and updates the feature UX spec if delivery differs.
- `Follow-up` entries describe real out-of-scope work, never unmet acceptance criteria.
