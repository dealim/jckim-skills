# Step 10: 겹치는 기존 스킬 삭제

## Read First

- `docs/design/2026-12-10-skill-suite.md` (R9)
- `~/.agents/.skill-lock.json`
- `tests/end-to-end.md`

## Context

새 세트가 전체 흐름까지 통과했으므로 같은 상황에 걸리는 기존 스킬을 지운다. 되돌릴 수 없는 작업이라 실행 전에 사용자 확인을 받는다.

## Interfaces

- Consumes: step 9 통과
- Produces: 없음

## Task

- 삭제 전에 대상 폴더 전체를 `~/src/jckim-skills-removed-backup-2026-12-10.tar.gz`로 묶어 둔다.
- 삭제 대상 (`~/.agents/skills/` 아래): `ask-matt`, `setup-matt-pocock-skills`, `to-spec`, `to-tickets`, `wayfinder`, `implement`, `implement-spec`, `chief-of-staff`, `triage`, `tdd`, `diagnosing-bugs`, `code-review`, `domain-modeling`, `disabled/domain-modeling`, `grill-with-docs`, `jckim-harness-bootstrap`. `disabled/` 폴더가 비면 함께 지운다.
- `~/.claude/skills/grilling`은 `diff -r`로 `~/.agents/skills/grilling`과 비교해 같을 때만 지운다. 다르면 남기고 차이를 보고한다.
- 설치 도구로 받은 스킬은 그 도구의 삭제 명령으로 지워 `.skill-lock.json` 기록도 없앤다. 삭제 명령이 없거나 실패하면 폴더를 지우고 `.skill-lock.json`에서 해당 항목을 뺀다.
- 남는 스킬 중 삭제 대상을 언급하는 문장을 찾는다 (`codebase-design`의 `implement`, `improve-codebase-architecture`의 `domain-modeling`, 그 밖에 검색으로 나오는 것). 찾은 문장을 사용자에게 보여주고 고칠지 둘지 `ask` 도구로 묻는다.
- 실행 전에 삭제 목록과 백업 경로를 `ask` 도구로 보여주고 확인을 받는다.

## Acceptance Criteria

- Run: `tar -tzf ~/src/jckim-skills-removed-backup-2026-12-10.tar.gz | grep -c 'SKILL.md$'`
  Expected: 16 이상
- Run: `cd ~/.agents/skills && ls -d ask-matt setup-matt-pocock-skills to-spec to-tickets wayfinder implement implement-spec chief-of-staff triage tdd diagnosing-bugs code-review domain-modeling grill-with-docs jckim-harness-bootstrap disabled 2>/dev/null | wc -l`
  Expected: `0`
- Run: `jq -r '.skills | keys[]' ~/.agents/.skill-lock.json | grep -cxE 'ask-matt|setup-matt-pocock-skills|to-spec|to-tickets|wayfinder|implement|implement-spec|chief-of-staff|triage|tdd|diagnosing-bugs|code-review|domain-modeling|grill-with-docs'`
  Expected: `0`
- Run: `ls -d ~/.agents/skills/grilling ~/.agents/skills/grill-me`
  Expected: 두 폴더 모두 있다
- 확인: 새 omp 세션의 스킬 목록
  Expected: 삭제한 이름이 없고 `jckim-` 스킬 11개가 있다

## Update On Completion

- 모든 항목이 통과한 뒤에만 `index.json`의 step 10을 `completed`로 바꾸고 계획 전체 상태를 `completed`로 바꾼다.
- 삭제한 목록, 백업 경로, 남긴 것과 이유를 이 파일 끝에 적는다.
- 커밋: `docs: record removal of superseded skills`

## Prohibited

- 사용자 확인 전 삭제
- 삭제 대상이 아닌 스킬의 삭제
- 백업 파일 삭제

## Execution Log

- 2026-12-11 백업: `~/src/jckim-skills-removed-backup-2026-12-10.tar.gz` (SKILL.md 16개, 당시 `~/.agents/.skill-lock.json` 포함).
- 사용자 확인 후 삭제. `npx skills remove -g -y`로 mattpocock 출처 14개(ask-matt, setup-matt-pocock-skills, to-spec, to-tickets, wayfinder, implement, implement-spec, chief-of-staff, triage, tdd, diagnosing-bugs, code-review, domain-modeling, grill-with-docs)를 지워 lock 기록도 없앴다. `disabled/domain-modeling`, `jckim-harness-bootstrap`은 폴더를 직접 지우고 빈 `disabled/`도 지웠다.
- 남김: `grilling`, `grill-me`. `~/.claude/skills/grilling`은 복사본이 아니라 `~/.agents/skills/grilling`을 가리키는 링크라 사용자 선택으로 남겼다.
- 남는 스킬의 언급: `improve-codebase-architecture/SKILL.md:66`의 "domain-modeling" 호출. 설치본이라 사용자 선택으로 그대로 둔다.
- 확인: 삭제 대상 `ls` 0, lock 항목 0, grilling·grill-me 있음, 새 omp 세션의 스킬 목록에 삭제한 이름 없음, `jckim-` 11개. (`grill-me`는 이전부터 omp 목록에 나오지 않았다.)
