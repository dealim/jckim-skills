# greeting

## Memory & Plans

| 디렉토리 | 언제 읽나 | 내용 |
|----------|----------|------|
| `docs/memory/prd/` | 요구사항 확인 시 | 요구사항, 현재 상태 |
| `docs/plans/` | 계획 실행 시 | dated plan과 step |

## Git Workflow

- 기능 1개 = 브랜치 1개 = `.worktrees/<브랜치>` worktree 1개. step 1개 = 커밋 1개. Conventional Commits.
- 마무리: 기능 브랜치 커밋을 보고하고 `main`에 merge되었는지 명시합니다. 로컬 merge / push 후 PR / 그대로 두기 중 하나를 사용자에게 고르게 하고, 고른 것만 실행합니다. 고르기 전에는 merge나 push를 하지 않습니다. merge한 경우에만 worktree와 브랜치를 정리합니다.
- amend, rebase, reset, force-push는 사용자의 명시적 요청 없이 하지 않습니다.

## Working Rules

- 테스트: `npm test`
