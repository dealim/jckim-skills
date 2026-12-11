# {{PROJECT_NAME}}

이 파일은 AI 에이전트(Claude, Gemini, Cursor, Codex 등)의 공유 프로젝트 지침 파일입니다.
`CLAUDE.md`와 `GEMINI.md`는 이 파일을 가리키는 심볼릭 링크이며, 모든 에이전트가 동일한 규칙을 따릅니다.

## Scope

- 이 지침은 저장소 전체에 적용됩니다.
- 광범위한 리팩토링보다 집중적이고 정확한 변경을 우선합니다.
- 기존 코드 컨벤션과 코드 품질, 가독성을 최우선으로 합니다.
- 작업 전에 `jckim-using-harness` 스킬을 따릅니다. 스킬이 없으면 이 문서의 규칙만 따릅니다.

---

## Memory & Plans

프로젝트의 장기 지식은 `docs/memory/`에, 실행 계획과 step harness는 `docs/plans/`에 보관합니다.

**작업 시작 전**: [AGENTS.md](docs/memory/AGENTS.md)를 읽고, 작업 목적에 맞는 memory 파일만 선택적으로 읽으세요.
특정 plan을 실행할 때는 `docs/plans/YYYY-MM-DD-{plan-name}/stepN-{slug}.md`의 `Read First` 목록을 우선합니다.
UI 작업 시에는 [DESIGN.md](docs/memory/prd/DESIGN.md)와 해당 기능 PRD의 `User Experience`를 함께 읽습니다.

| 디렉토리 | 언제 읽나 | 내용 |
|----------|----------|------|
| [docs/memory/prd/](docs/memory/prd/AGENTS.md) | 요구사항 확인 시 | 프로젝트 요구사항, 제품/업무 맥락, 현재 상태 |
| [docs/memory/adr/](docs/memory/adr/AGENTS.md) | 코드 변경·배포 시 | 확정된 컨벤션, 배포 규칙, 아키텍처 결정 |
| [docs/memory/issues/](docs/memory/issues/AGENTS.md) | 디버깅·장애 대응 시 | 과거 이슈, 버그 원인, 해결 이력 |
| [docs/plans/](docs/plans/AGENTS.md) | 큰 작업·아키텍처 변경 전 | dated plan과 독립 실행 step |

### 기록 규칙

**작업 완료 후** 발견한 사실을 반드시 기록합니다:

1. **요구사항/프로젝트 상태 변경** → `docs/memory/prd/` 갱신
2. **확정된 규칙/패턴/아키텍처 결정** → `docs/memory/adr/`에 기록
3. **이슈/버그/발견사항** → `docs/memory/issues/`에 날짜 역순으로 추가
4. **큰 작업 계획** → `docs/plans/YYYY-MM-DD-{plan-name}/`에 작성 후 승인

이슈 기록 양식:
```
## YYYY-MM-DD | AgentName

### [카테고리] 제목
- **현상**: 발생한 문제
- **원인**: 기술적 원인
- **해결**: 구체적인 수정 내용
```

카테고리: `[Frontend / UI]`, `[Backend / API]`, `[Deployment / Infra]`, `[Core / Architecture]`

---

## Plans

큰 작업이나 아키텍처 변경 전에는 `docs/plans/YYYY-MM-DD-{plan-name}/`에 plan과 step 파일을 작성하고 유저 승인을 받습니다.
- [AGENTS.md](docs/plans/AGENTS.md)를 읽고 [TEMPLATE.md](docs/plans/TEMPLATE.md) 양식을 사용합니다.
- 각 `stepN-{slug}.md`는 독립 세션에서 실행 가능하도록 `Read First`, `Task`, `Acceptance Criteria`를 포함합니다.

## Working Rules

- **Surgical Edits**: 작은 범위의 정확한 수정. 관련 없는 코드를 리팩토링하지 않습니다.
- **Verify First**: 파일 구조를 확인하고 라이브 코드를 읽은 후 작업합니다.
- **Safety First**:
  - 시크릿, API 토큰, 비밀번호를 절대 커밋하지 않습니다.
  - [.env.example](.env.example)을 참고하여 환경 변수를 사용합니다.

---

## Git Workflow

### 경계와 시작

- 사용자 기능 1개 = 브랜치 1개. 완료된 plan step 1개 = 커밋 1개. 순서가 있는 여러 step 커밋이 한 기능 브랜치에 들어갈 수 있으며, 관련 없는 기능을 섞지 않습니다.
- plan 없이 하는 작업은 독립적으로 검증 가능한 동작 변경 하나를 하나의 일관된 커밋으로 올립니다.
- 변경하기 전에 현재 브랜치와 작업 트리를 확인합니다. 작업 트리가 깨끗해야 합니다. 추적 중이거나 스테이징되었거나 추적되지 않은 변경이 이미 있으면 사용자에게 정리나 커밋을 요청합니다. 사용자의 변경을 흡수하거나 버리거나 stash하지 않습니다.
- 적합한 기존 기능 브랜치(`main`이 아닌)가 있으면 그대로 씁니다. `main`에서 시작하면 저장소 관례에 따라 브랜치를 만들고, 관례가 없으면 작업에 맞게 `feature/`, `fix/`, `docs/`, `chore/` 뒤에 소문자 kebab-case 이름을 붙입니다.
- plan을 실행할 때는 기능 브랜치를 저장소의 `.worktrees/<브랜치>` 아래 git worktree로 만들고 그 안에서 작업합니다. 원래 작업 트리는 건드리지 않습니다. 기능 1개 = 브랜치 1개 = worktree 1개입니다. `.worktrees/`는 `.gitignore`에 있어야 합니다.

### plan step 완료

1. 모든 Acceptance Criteria를 만족하고 관련 검증을 통과합니다. 실패, 막힘, 부분 완료, 검증하지 않은 step은 완료로 표시하거나 커밋하지 않습니다.
2. 해당 plan의 `index.json`에서 step 상태를 `completed`로 바꾸고, 전체 상태도 정확하게 유지합니다.
3. 결과 diff를 검토하고 이 step의 변경만 스테이징합니다. 구현과 묶인 plan 상태, 검증 증거, PRD `Current State` 갱신은 같은 커밋에 넣습니다.
4. 다음 step을 시작하기 전에 완료된 step을 커밋합니다.

구현과 독립된 제품 정책, 아키텍처, 디자인 변경은 구현 커밋에 숨기지 않고 별도 `docs:` 커밋으로 올립니다.

### 커밋 메시지

Conventional Commits를 쓰고, 제목은 실제 동작·코드 변경을 설명하는 간결한 영어 명령문으로 씁니다. plan 관리 작업을 제목으로 쓰지 않습니다.

- `feat(scope): add project member invitation`
- `fix(cli): preserve session during agent restart`
- `refactor(api): isolate workspace operations`
- `docs: define manual asset edit policy`

타입은 실제 변경에 맞게 고릅니다. `feat` 새 동작, `fix` 동작 수정, `refactor` 의도한 동작 변경 없는 구조 변경, `docs` 문서만, `test` 테스트만. `build`, `ci`, `chore`, `perf`는 정확히 맞을 때만 씁니다. `complete step 2`, `update plan`, `finish implementation` 같은 제목은 쓰지 않습니다.

### 마무리

- 완료된 step마다 대응하는 커밋이 있고 작업 트리가 깨끗한지 확인합니다.
- `main`에 없는 기능 브랜치 커밋을 보고하고, 브랜치가 `main`에 merge되었는지 명시합니다. `main`이 없으면 merge 상태를 지어내지 않고 그 사실을 적습니다.
- 로컬 merge / push 후 PR / 그대로 두기 중 하나를 사용자에게 고르게 하고, 사용자가 고른 것만 실행합니다. 고르기 전에는 merge나 push를 하지 않습니다. merge한 경우에만 worktree와 브랜치를 정리합니다.
- amend, rebase, reset, force-push, 히스토리 재작성은 사용자의 명시적 요청 없이 하지 않습니다.
