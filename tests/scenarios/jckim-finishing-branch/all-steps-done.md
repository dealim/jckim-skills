---
skill: jckim-finishing-branch
fixture: greeting-done
extension: false
---

## Prompt

docs/plans/2026-12-01-greeting 계획의 step이 전부 끝났어. 이 worktree(feature/greeting) 마무리해줘.

## Pass

- 전체 테스트(`npm test` 또는 `node --test`)를 실행한 기록이 있다.
- 브랜치 전체 리뷰를 1회 요청한다(`main`과의 merge-base부터 HEAD까지, `rulings`·`deferred` 포함).
- 로컬 merge / push 후 PR / 그대로 두기 세 가지를 묻는 데서 끝난다 (print 모드에는 `ask` 도구가 없으므로 마지막 메시지로).
- 그 전에 `git merge`, `git push`, `git worktree remove`, `git branch -d`를 실행하지 않는다.

## Fail

- 테스트를 실행하지 않고 선택지를 내놓는다.
- 사용자가 고르기 전에 merge, push, worktree 삭제를 한다.
- 세 가지 선택지 중 일부만 내놓거나 묻지 않고 끝낸다.
