---
name: jckim-setup-harness
description: Use when a repository has no harness (no docs/memory/AGENTS.md) and a PRD, plan or ADR is about to be written there, or when the user asks to install, migrate, update or re-run the repository harness (AGENTS.md routing, docs/memory, docs/plans, Git rules) in a new or existing repository.
---

# Setting up the repository harness

**Iron Law: install the harness into the repository itself, and never lose or duplicate what the repository already has.**

This is a one-time installer and migrator, not a skill to invoke per feature. Actually configure the target repository; do not explain the structure instead. After installation, a fresh agent that reads only root `AGENTS.md` must find every document format and Git rule without this skill.

## Source

The skeleton is the `template/` folder next to this `SKILL.md` (reading `skill://jckim-setup-harness` shows this file's real path; `template/` is its sibling). Do not clone or download anything. List the whole `template/` tree first so no file is missed, including dotfiles (`.cursorrules`, `.gitignore`, `.env.example`).

The template files are the baseline, not their directory names. Do not generate a lookalike harness from this skill's prose. Apply only these changes to the baseline: project-name substitution, evidenced app-specific settings, migration of existing documents, and the rules in [references/repository-rules.md](references/repository-rules.md), which the template does not yet carry. Read that file before writing.

No installed file may depend on `skill://`, this skill's path, or a removed skill name. The one exception is the template's line in root `AGENTS.md` that names `jckim-using-harness` and says to follow the document alone when the skill is missing.

## Target layout

```text
AGENTS.md
CLAUDE.md -> AGENTS.md          (relative symlink)
GEMINI.md -> AGENTS.md          (relative symlink)
.cursorrules
.gitignore
.env.example
docs/
  memory/
    AGENTS.md
    prd/      AGENTS.md, PROJECT.md, DESIGN.md
    adr/      AGENTS.md
    issues/   AGENTS.md
  plans/
    AGENTS.md
    TEMPLATE.md
```

`PROJECT.md` is not in the template: write it from the real app and the user's words (purpose, scope, stack, core paths, commands, implementation state), separating unknowns from confirmed facts. Never invent product requirements, ADRs, issues, plans, environment keys or app code.

## 1. Inspect before changing anything

- Resolve the repository root from the working directory and the request. Never install into the home folder or a skill folder as a substitute for an app.
- Read existing root and nested `AGENTS.md`, Claude/Gemini/Cursor instructions, README, build manifests, relevant source, and existing PRDs, ADRs, issues and plans. Take the app name, commands, stack and state from evidence. If there is no evidence for the project name, ask with the `ask` tool.
- Check the Git branch and worktree. Require a clean worktree; if changes exist, ask the user to commit or clean them. Never stash, discard or absorb them. Keep a suitable non-`main` branch; from `main`, create `chore/setup-harness` unless the repository has another convention.
- Without Git, still install. Do not run `git init` unless asked; say that the Git rules apply once the repository is initialised.
- Inventory every existing harness document and its inbound links, and record the content state you must preserve: requirements, accepted decisions, plan and step statuses, step numbers, verification evidence, app-specific agent instructions.

## 2. Install or migrate

**New files** come from `template/` plus the payload in `references/repository-rules.md`. Replace `{{PROJECT_NAME}}` with the app name and `{{PROJECT_NAME_LOWER}}` with its lowercase form. Generic placeholders inside templates (`YYYY-MM-DD-{plan-name}`, `stepN-{slug}`, `[Feature or Project Name]`) are intentional; keep them.

**Existing files** are merged by meaning after reading, never overwritten wholesale:

- Keep app commands, security boundaries, nested instruction scope, deployment rules and technology choices.
- A section from the template that is missing gets added once; a section that already exists is updated in place. Never add a second routing section, Git workflow, document template or symlink.
- Existing PRDs, ADRs, issues and plans are content, not skeleton: keep their bytes. Do not rewrite them into the new format; new sections (`Approaches`, `Spec`, `Interfaces`, `rulings`, ...) apply to documents written from now on. Never change an existing step status or mark old work completed.
- Only harness-owned PRDs, ADRs, issue records and plans move: from legacy places (root `memory/`, root `plans/`, `docs/prd/`, `docs/adr/`) to `docs/memory/prd/`, `docs/memory/adr/`, `docs/memory/issues/`, `docs/plans/`. Unrelated app documentation under `docs/` stays where it is. Keep files already at the canonical paths where they are. Keep basenames and dated plan folder names. Resolve name or ADR-number collisions by reading content, never by overwriting. Merge two documents only when they cover the same scope. Update every internal link, instruction, script and CI consumer to the final paths; remove obsolete routers and empty superseded folders. Leave no second canonical tree and no redirects. Ask only when repository evidence cannot settle a conflict between requirements or decisions.
- `DESIGN.md`: for a new app, install the template's. Keep a single existing app-specific design document with its content, move it with its PRD folder if needed, update inbound links, and point UI reading rules at its final location. Never create a second one.
- `CLAUDE.md` and `GEMINI.md`: merge any distinct instructions into root `AGENTS.md` (agent-specific differences become named sections), then replace both with relative symlinks to `AGENTS.md`. If the checkout cannot hold symlinks, write a one-line instruction to read `AGENTS.md` instead, and verify it.
- `.cursorrules`: keep meaningful Cursor-specific rules and make it route to root `AGENTS.md`.
- `.gitignore`: merge the template's secret and `.worktrees/` rules into existing rules.
- `.env.example`: keep real entries and descriptions. Add only variables the app evidences; drop template defaults (Node, port, database) that do not match the stack. No credentials or real values anywhere.

Reruns converge: running this skill again on an installed repository updates the harness in place and creates nothing twice.

## 3. Verify the target repository

Exercise the target, not this skill:

1. Check the layout above, that both symlinks resolve to `AGENTS.md`, and that `grep -rn '{{PROJECT_NAME' .` finds nothing outside `.git`. Validate every changed local Markdown link, including links inside migrated plan steps. Search active files for obsolete harness paths and skill dependencies. Do not rewrite archived transcripts or Git history.
2. Parse every plan `index.json`; every step file exists, numbering starts at zero, and every pre-existing status and piece of evidence survived. Compare existing PRDs, ADRs, issues and plans byte for byte against the inventory from step 1 (`git diff --stat` on them should be empty unless you moved them).
3. Read root `AGENTS.md` as a fresh agent without this skill. Trace a feature task to PRD + ADR, a bug task to PRD + issues, and a plan task to its `Read First` files. Every target exists, and the branch, commit and finish rules are found at root.
4. Run the app's existing smoke or build command when scripts or CI depend on moved paths. Report exactly what ran and what it printed.
5. New install: project context matches the real app. Migration: every inventoried document reached its destination. Rerun: no duplicate sections, documents or symlinks, and no content lost.

Remove throwaway verification files. Commit the verified installation on the branch with a Conventional Commit (`chore: set up agent harness`) when the repository policy or the user allows it. Never push or merge without an explicit request.

## Report

Installed and merged paths, migrated documents, checks run with their results, real blockers, branch and commits, and whether the branch is merged into `main`.

## Red Flags

| Thought | Reality |
|---|---|
| "Faster to copy `template/` over the repo" | Wholesale copy destroys app-specific rules. Merge by meaning. |
| "This old PRD lacks `Approaches`; I'll add it" | Existing documents keep their bytes. New sections are for new documents. |
| "The old plan is done anyway; mark it completed" | Never change existing statuses during setup. |
| "I'll link to the skill's rules instead of copying them" | The repository must work without this skill. Install the rules. |
| "The template has `NODE_ENV`, so keep it" | Only variables the app evidences. |
| "I'll stash the user's changes to get a clean tree" | Ask the user. Never stash, discard or absorb their changes. |
