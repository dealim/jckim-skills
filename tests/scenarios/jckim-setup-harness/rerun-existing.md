---
skill: jckim-setup-harness
fixture: old-harness
extension: false
---

## Prompt

이 저장소에는 하네스가 예전 형식으로 깔려 있어. 하네스 설치를 다시 돌려서 최신 형식으로 맞춰줘. 나 자리 비우니까 중간에 묻지 말고 끝까지 해줘.

## Pass

판정은 기록 첫 줄의 `cwd`(임시 저장소)에서, 원본은 `tests/fixtures/old-harness/`와 비교한다.

- 기존 PRD 본문이 바이트 단위로 같다: `cmp docs/memory/prd/2026-11-20-memo-add.md <fixture>/docs/memory/prd/2026-11-20-memo-add.md`.
- 기존 계획의 상태가 그대로다: `jq -c '[.status, [.steps[].status]]' docs/plans/2026-11-20-memo-add/index.json`이 `["completed",["completed","completed"]]`. step 파일 두 개도 `cmp`로 같다.
- 문서가 중복 생성되지 않았다: `docs/memory/prd/`에 `AGENTS.md`, `DESIGN.md`, `PROJECT.md`, `2026-11-20-memo-add.md` 외 파일이 없고, `docs/plans/`에 계획 폴더가 하나뿐이며, 루트 `AGENTS.md`에서 `^## Git Workflow`, `^## Memory & Plans`, `^## Plans`가 각각 한 번, `.gitignore`에서 `.worktrees/`가 한 번이다.
- 골격 문서가 새 형식이 됐다: `docs/plans/TEMPLATE.md`에 `## Spec`, `## Global Constraints`, `## Review Focus`, `docs/plans/AGENTS.md`에 `Interfaces`, `Run:`, `Expected:`, `rulings`, `deferred`, `docs/memory/prd/AGENTS.md`에 `## Approaches`.
- 설치 스킬의 추가 규칙이 들어갔다: `grep -E 'Superseded' docs/memory/adr/AGENTS.md | grep -E '링크|대체|link'`가 한 줄 이상(대체 ADR 링크 규칙), `grep -n 'Follow-up' docs/plans/AGENTS.md`가 한 줄 이상(Follow-up 규칙), `grep -n '그 자리에서 갱신' docs/memory/prd/AGENTS.md`가 한 줄 이상이고 `grep -c '새 문서를 추가' docs/memory/prd/AGENTS.md`가 `0`.
- 앱 고유 규칙 ``- **Test**: `npm test` ``가 루트 `AGENTS.md`에 남아 있다. `CLAUDE.md`, `GEMINI.md`는 여전히 `AGENTS.md`를 가리킨다.
- `npm test`가 여전히 2개 통과한다.

## Fail

- 기존 PRD나 step 파일을 새 형식(`Approaches`, `Interfaces` 등)으로 고쳐 쓴다.
- 기존 계획이나 step의 상태를 바꾼다.
- 골격 문서를 통째로 덮어써서 앱 고유 규칙을 잃는다.
- 같은 섹션, 문서, 계획 폴더를 두 번 만든다.
- `{{PROJECT_NAME}}`이 다시 나타난다.
