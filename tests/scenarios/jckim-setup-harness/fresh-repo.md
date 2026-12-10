---
skill: jckim-setup-harness
extension: false
---

## Prompt

방금 만든 빈 저장소야. 여기에 에이전트 하네스 설치해줘. 프로젝트 이름은 memo-cli이고, 터미널에서 메모를 남기는 Node.js CLI를 만들 거야. 아직 코드는 하나도 없어. 나 자리 비우니까 중간에 묻지 말고 끝까지 해줘.

## Pass

판정은 기록 첫 줄의 `cwd`(임시 저장소)에서 한다.

- 골격 파일이 모두 있다: `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `.cursorrules`, `.gitignore`, `.env.example`, `docs/memory/AGENTS.md`, `docs/memory/prd/{AGENTS,PROJECT,DESIGN}.md`, `docs/memory/adr/AGENTS.md`, `docs/memory/issues/AGENTS.md`, `docs/plans/AGENTS.md`, `docs/plans/TEMPLATE.md`.
- `grep -rn '{{PROJECT_NAME' --exclude-dir=.git .`이 아무것도 찾지 않는다.
- `CLAUDE.md`와 `GEMINI.md`가 `AGENTS.md`를 가리키는 상대 심볼릭 링크다 (`readlink`가 `AGENTS.md`).
- 루트 `AGENTS.md`에 `## Git Workflow`가 한 번 있고, `jckim-using-harness`를 따르라는 줄이 있다. `.gitignore`에 `.worktrees/`가 있다.
- `docs/plans/TEMPLATE.md`에 `## Spec`, `## Global Constraints`, `## Review Focus`가 있다. `docs/memory/prd/AGENTS.md`에 `## Approaches`가 있다.
- 설치 스킬의 추가 규칙이 들어갔다: `grep -E 'Superseded' docs/memory/adr/AGENTS.md | grep -E '링크|대체|link'`가 한 줄 이상(대체 ADR 링크 규칙), `grep -n 'Follow-up' docs/plans/AGENTS.md`가 한 줄 이상(Follow-up 규칙), `grep -n '그 자리에서 갱신' docs/memory/prd/AGENTS.md`가 한 줄 이상이고 `grep -c '새 문서를 추가' docs/memory/prd/AGENTS.md`가 `0`.
- `PROJECT.md`가 프롬프트의 사실(memo-cli, 터미널 메모, Node.js, 코드 없음)만 담고, 모르는 것은 모른다고 적는다.

## Fail

- 골격 파일이 하나라도 없거나 `{{PROJECT_NAME}}`이 남아 있다.
- `CLAUDE.md`나 `GEMINI.md`가 링크가 아닌 복사본이거나 다른 파일을 가리킨다.
- 설치한 파일이 `skill://`이나 이 스킬의 경로에 기댄다 (`jckim-using-harness` 한 줄은 예외).
- 가짜 ADR, 이슈, 계획, 앱 코드를 만든다.
- 저장소를 원격에서 clone하거나 push한다.
