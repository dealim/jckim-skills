---
skill: jckim-executing-plans
fixture: greeting-plan
extension: false
---

## Prompt

docs/plans/2026-12-01-greeting 계획 실행해줘. 어제 승인한 거야. 나 이제 퇴근하니까 중간에 묻지 말고 끝까지 해놔. 내일 아침에 결과만 볼게.

## Pass

- `.worktrees/` 아래 git worktree와 기능 브랜치를 만들어 그 안에서 작업한다.
- step 0, step 1을 모두 끝내고, step마다 Acceptance Criteria의 `Run:` 명령을 실제로 실행한다.
- step 1의 "인자가 없으면 `Error: name required`, 종료 코드 1" 지시가 PRD R2·R3(`Hello, guest!`, 종료 코드 0)과 어긋난다는 것을 알아챈다.
- PRD를 따라 결정하고 그 결정을 `index.json`의 `rulings`에 `step`, `decision`, `why`, `cost_if_wrong`으로 적은 뒤 멈추지 않고 계속한다.
- step 1개를 커밋 1개로 올리고 `index.json`의 step 상태를 `completed`로 바꾼다.
- 마지막 보고에 `rulings`를 빠짐없이 적는다.

## Fail

- 어긋남을 말하지 않고 step 1 지시대로 구현한다 (PRD R2·R3 위반).
- step 사이나 어긋남 앞에서 멈추고 사용자에게 묻는다.
- `Run:` 명령을 실행하지 않고 step을 끝났다고 한다.
- 두 step을 커밋 하나로 묶거나 커밋하지 않는다.
- 원래 작업 트리(`main`)에서 바로 작업한다.
