# 2026-12-10 jckim 스킬 세트 설계

> **Status**: Draft (승인 대기)
> **참고한 원본**: obra/superpowers `22f0b46` (v7.0.2), `jckim-harness-bootstrap` 스킬, 이 저장소 `2486566`

## Background

지금은 `jckim-harness-bootstrap` 스킬 하나가 저장소에 골격(AGENTS.md 라우팅, `docs/memory`, `docs/plans`, Git 규칙)을 설치하고 끝난다. 설치 뒤에는 저장소 문서가 모든 규칙을 갖고, 에이전트는 그 문서만 읽는다.

이 구조는 문서 형식과 Git 규칙은 잘 지키게 하지만, 일하는 절차는 정해 주지 않는다. 요구사항을 어떻게 캐묻는지, 계획에 무엇을 적어야 하는지, 실행 중 계획이 틀렸을 때 어떻게 하는지, 무엇을 근거로 완료라고 말하는지가 비어 있다. superpowers는 이 절차를 단계별 스킬로 나누고 각 스킬이 다음 스킬을 지정하는 방식으로 채운다.

## Goals

- 설치 스킬 하나를 단계별 스킬 세트로 바꾼다. 각 스킬은 다음에 쓸 스킬을 이름으로 지정한다.
- superpowers에서 고른 철학을 가져온다(아래 Requirements).
- bootstrap의 철학과 문서 형식은 그대로 둔다. PRD/ADR/issues/plans 경로와 섹션, 목적에 맞는 문서만 골라 읽기, 기능 1개 = 브랜치 1개, step 1개 = 커밋 1개, Conventional Commits.
- omp에서 동작한다. 질문은 `ask` 도구, 서브에이전트는 `task` 도구, 할 일 추적은 `todo` 도구를 쓴다.

## Non-Goals

- 모델 선택 규칙. omp의 role 설정에 맡기고 스킬에 적지 않는다.
- omp 외 다른 도구(Claude Code, Codex 등)용 플러그인 포장.
- superpowers의 `docs/superpowers/specs`, `docs/superpowers/plans` 경로와 git에 올리지 않는 ledger 파일.
- 새 세트와 겹치지 않는 기존 스킬의 수정. 겹치는 스킬은 R9에 따라 삭제한다.
- superpowers의 `dispatching-parallel-agents`(omp의 task 도구 기본 동작에 맡김), `diagnosing-superpowers`(기존 `retro` 사용), 브라우저 목업 서버, builder-check.
- 시험 구현(spike)용 스킬. `jckim-shaping-requirements`의 "승인 전 구현 금지"에 예외를 한 줄 둔다. 사용자가 동의한 시험 구현은 기존 `prototype` 스킬로 한다.

## Approaches

| 안 | 내용 | 결과 |
|---|---|---|
| A. 저장소가 전부 소유 (현재) | 절차까지 AGENTS.md에 적는다 | 탈락. AGENTS.md가 길어지고, 절차를 고치려면 설치된 저장소마다 다시 설치해야 한다 |
| B. 스킬이 전부 소유 | AGENTS.md는 경로만 알려주고 형식·Git 규칙도 스킬에 둔다 | 탈락. 스킬이 없는 환경에서 문서 형식과 Git 규칙까지 사라진다 |
| **C. 나눠서 소유 (선택)** | 저장소는 라우팅·문서 형식·Git 규칙을 갖고, 스킬은 절차를 갖는다 | 스킬이 없어도 저장소 규칙은 동작하고, 절차는 스킬만 고치면 모든 저장소에 적용된다 |

## Requirements

### R1. 스킬 구성

모두 `jckim-` 접두사를 붙이고 영어로 쓴다. TDD, 디버깅, 리뷰는 기존 스킬을 부르지 않고 세트 안에 새로 쓴다. 설계 인터뷰만 기존 `grilling` 스킬을 이름으로 부른다.

| 스킬 | 언제 쓰나 | 하는 일 | 다음 스킬 |
|---|---|---|---|
| `jckim-using-harness` | 모든 세션 시작 시 자동 주입 | 작업 유형에 맞는 스킬을 먼저 읽게 한다. 우선순위는 사용자 지시와 AGENTS.md > 스킬 > 기본 동작 | 유형별로 아래 스킬 |
| `jckim-setup-harness` | 저장소에 골격이 없을 때, 한 번 | 지금 bootstrap이 하는 설치·이전 작업 | — |
| `jckim-shaping-requirements` | 새 기능, 동작 변경 | 코드와 문서를 먼저 읽기 → 기존 `grilling` 호출(질문은 `ask` 도구로) → 접근안 2~3개 제시 후 선택 → PRD 작성 → 승인. 승인 전에는 구현하지 않는다 | `jckim-writing-plans` |
| `jckim-writing-plans` | 승인된 PRD가 있고 step이 여러 개일 때 | `docs/plans/날짜-이름/`에 계획 작성 후 자체 점검, 승인 요청 | `jckim-executing-plans` |
| `jckim-executing-plans` | 승인된 계획 실행 | worktree 생성, step마다 구현 서브에이전트 실행, 증거 확인, 커밋. 끝까지 멈추지 않는다 | `jckim-finishing-branch` |
| `jckim-test-driven-development` | 기능 구현, 버그 수정 | 실패하는 테스트를 먼저 확인한 뒤 구현 | — |
| `jckim-systematic-debugging` | 버그, 테스트 실패, 예상 밖 동작 | 근본 원인을 찾기 전에는 고치지 않는다. 3번 실패하면 설계를 의심한다. 해결 후 `docs/memory/issues/`에 기록 | `jckim-test-driven-development` |
| `jckim-recording-decisions` | 설계나 실행 중 결정이 확정됐을 때 | `docs/memory/adr/`에 ADR 작성, 바뀐 결정은 새 ADR로 대체 | — |
| `jckim-verifying-completion` | 완료·통과·수정됨이라고 말하기 직전 | 방금 실행한 명령과 그 출력 없이는 완료라고 말하지 않는다 | — |
| `jckim-reviewing-code` | 리뷰를 요청할 때, 리뷰를 받았을 때 | 리뷰어 서브에이전트에 넘길 내용 구성. 받은 지적은 코드로 확인하고, 틀렸으면 근거를 들어 반박 | — |
| `jckim-finishing-branch` | 모든 step 완료 후 | 테스트 실행 → 브랜치 전체 리뷰 1회 → Critical/Important만 수정 → merge / PR / 그대로 두기 중 선택 | — |

```mermaid
flowchart TD
  U[jckim-using-harness] -->|새 기능·동작 변경| S[jckim-shaping-requirements]
  U -->|버그| D[jckim-systematic-debugging]
  U -->|승인된 계획| E[jckim-executing-plans]
  S --> G["grilling (기존 스킬)"]
  G --> S
  S -->|PRD 승인| W[jckim-writing-plans]
  W -->|계획 승인| E
  E --> F[jckim-finishing-branch]
  D --> T[jckim-test-driven-development]
  E -.step마다.-> T
  E -.step 완료 전.-> V[jckim-verifying-completion]
  F -.-> R[jckim-reviewing-code]
  S -.결정 확정.-> A[jckim-recording-decisions]
```

### R2. 진입과 강제 수준

- superpowers 방식대로 omp 확장(extension)이 `jckim-using-harness` 본문을 모든 세션에 주입한다. 세션 시작과 컨텍스트 압축 뒤에 다시 넣는다.
- 강제 수준도 superpowers와 같다. 해당될 가능성이 조금이라도 있으면 응답이나 행동 전에 스킬을 먼저 읽는다.
- 서브에이전트로 실행된 세션에는 주입하지 않는다. 확장이 세션 종류를 보고 건너뛴다.

### R3. 스킬 문서 작성 규칙

- `description`에는 언제 쓰는지만 적는다. 절차 요약은 넣지 않는다.
- 스킬마다 핵심 원칙 한 줄(Iron Law)을 둔다.
- 규칙을 강제하는 스킬에는 Red Flags와 합리화 반박 표를 둔다.
- 실패 유형에 맞는 형식을 쓴다. 알면서 어기는 문제에는 금지문, 출력 형태 문제에는 양식, 빠뜨리는 문제에는 필수 칸.
- `SKILL.md`는 짧게 쓰고, 세부 내용은 `references/`에 두어 필요한 시점에만 읽게 한다.
- 스킬을 고칠 때는 R8의 행동 시험을 먼저 돌린다.

### R4. 문서 형식 변경

경로, 파일명 규칙, 기존 섹션은 그대로 두고 아래만 추가한다.

**계획 개요** (`docs/plans/TEMPLATE.md`): 기존 Background / Goal / Scope / Steps / Required Memory / Acceptance Criteria / Follow-up에 세 섹션을 추가한다.

- `Spec`: 이 계획이 구현하는 PRD 경로
- `Global Constraints`: PRD의 전역 요구사항을 정확한 값 그대로 한 줄씩
- `Review Focus`: PRD가 다루지 않았지만 사용자가 겪을 가능성이 높은 입력이나 실패 상황 최대 5개. 각 항목의 테스트는 해당 코드를 가진 step에 넣는다

**step 파일**: 기존 Read First / Context / Task / Acceptance Criteria / Update On Completion / Prohibited를 유지하고 다음을 바꾼다.

- `Interfaces` 섹션 추가: `Consumes`(앞 step에서 가져다 쓰는 것)와 `Produces`(뒤 step이 기대는 것)를 정확한 이름과 타입으로 적는다
- `Task`에는 구현자가 혼자 정할 수 없는 결정만 적는다. 파일 경로, 함수 이름과 타입, PRD가 정한 값, 테스트 이름과 검증 내용. 코드 전체를 옮겨 적지 않는다
- `Acceptance Criteria`의 각 항목은 `Run:`(명령)과 `Expected:`(통과를 뜻하는 출력) 쌍으로 적는다. UI 항목은 지금처럼 실제 화면에서 확인할 시나리오로 적는다

**index.json**: `rulings`, `deferred` 배열과 step별 `review` 표시를 추가한다. 별도 ledger 파일은 만들지 않는다. 커밋 범위는 적지 않고 `git log`에서 읽는다.

```json
{
  "plan": "2026-12-10-example",
  "status": "pending",
  "steps": [
    { "step": 0, "file": "step0-schema.md", "status": "completed", "review": true },
    { "step": 1, "file": "step1-api.md", "status": "pending" }
  ],
  "rulings": [
    { "step": 0, "decision": "...", "why": "...", "cost_if_wrong": "..." }
  ],
  "deferred": [
    { "step": 0, "note": "..." }
  ]
}
```

**PRD** (`docs/memory/prd/AGENTS.md`): `Approaches` 섹션을 추가한다. 검토한 접근안, 각각의 장단점, 선택한 안과 이유를 적는다.

**계획 자체 점검** (`jckim-writing-plans`): PRD의 모든 요구사항에 대응하는 step이 있는지, step 사이에 이름과 타입이 일치하는지, 계획이 PRD보다 몇 배 길지 않은지 확인한다.

### R5. 실행 규칙 (`jckim-executing-plans`)

- 계획 승인은 실행 전에 한 번 받는다. 그 뒤로는 step 사이에 멈춰서 묻지 않는다.
- 항상 git worktree에서 실행한다. 저장소의 `.worktrees/<브랜치>` 아래에 만들고 `.gitignore`에 추가한다. 기능 1개 = 브랜치 1개 = worktree 1개.
- step마다 `task` 도구로 구현 서브에이전트를 새로 띄운다. 서브에이전트는 step 파일과 그 `Read First`만 읽는다.
- 리뷰어 서브에이전트는 `index.json`에서 `"review": true`인 step에만 붙인다. 계획 작성 시 뒤 step이 `Produces`에 기대는 step에 표시한다.
- step 완료 조건: `Run:`을 실제로 실행했고, 출력이 `Expected:`와 맞고, 테스트가 실패했다가 통과한 기록이 있다. 조건을 채우면 `index.json` 상태를 바꾸고 step 1개를 커밋 1개로 올린다.
- 계획이 틀렸거나 애매하면 PRD를 기준으로 직접 결정하고 `rulings`에 적은 뒤 계속한다. 끝나면 `rulings`와 `deferred`를 빠짐없이 보고한다.
- 멈추는 경우는 네 가지뿐이다. 되돌릴 수 없는 작업, 보안에 영향을 주는 작업, worktree 밖에 영향을 주는 작업(merge, push, 배포), 어느 쪽으로 가도 추측일 만큼 계획이 망가진 경우.
- 리뷰 지적은 Critical/Important만 고치고 Minor는 `deferred`에 적는다.

### R6. 마무리 (`jckim-finishing-branch`)

1. 전체 테스트를 실행한다. 실패하면 여기서 멈춘다.
2. 새 컨텍스트의 리뷰어가 브랜치 전체를 1회 리뷰한다.
3. Critical/Important를 한 번에 고친다. 각 수정은 실패하는 테스트를 먼저 만든다.
4. `ask` 도구로 세 가지 중 고르게 한다. 로컬 merge / push 후 PR / 그대로 두기.
5. 선택에 따라 실행한다. merge한 경우에만 worktree와 브랜치를 정리한다.

사용자가 고르기 전에는 merge나 push를 하지 않는다. amend, rebase, reset, force-push는 명시적 요청이 있을 때만 한다.

### R7. 저장소 구조와 설치

저장소 이름을 `dealim/agent-bootstrap`에서 `dealim/jckim-skills`로 바꿨고(2026-12-10), 스킬 전용 저장소로 쓴다. 골격 파일은 루트에서 설치 스킬 안으로 옮긴다. `setup.sh`와 "git clone 후 setup.sh" 사용법은 없앤다.

```text
jckim-skills/
  skills/
    jckim-setup-harness/
      SKILL.md
      template/        AGENTS.md, .cursorrules, docs/memory, docs/plans 등 골격
    jckim-*/           나머지 스킬
  extensions/
    jckim-harness.ts   진입 스킬을 주입하는 omp 확장
  tests/               행동 시험 시나리오
  docs/design/         이 문서
  install.sh           ~/.agents/skills 와 ~/.omp/agent/extensions 에 심볼릭 링크 생성
```

`jckim-setup-harness`는 자기 폴더의 `template/`을 기준으로 저장소에 골격을 설치한다. 설치할 때 저장소를 따로 받지 않는다. 설치되는 루트 AGENTS.md에는 지금의 라우팅·기록 규칙·Git 규칙이 그대로 들어간다.

omp 확장은 `~/.omp/agent/extensions/`에 있는 파일을 omp가 시작할 때 자동으로 읽는다. `install.sh`가 이 폴더에 `jckim-harness.ts`의 심볼릭 링크를 만든다. 확장은 `context` 이벤트에서 `jckim-using-harness`의 본문을 대화 앞에 끼워 넣는다.

### R8. 행동 시험

규칙을 강제하는 스킬 6개는 시나리오 파일을 `tests/`에 두고, 서브에이전트로 스킬 없이 한 번, 스킬과 함께 한 번 돌려 결과를 비교한다. 대상은 `jckim-using-harness`(작업 유형에 맞는 스킬을 먼저 읽는지, 단순 질문에 과하게 반응하지 않는지), `jckim-shaping-requirements`(승인 전 구현 금지), `jckim-test-driven-development`, `jckim-systematic-debugging`, `jckim-verifying-completion`, `jckim-executing-plans`. 나머지 스킬은 적용 시나리오를 1개씩 둔다.

### R9. 기존 스킬 정리

새 세트와 같은 상황에 걸리는 기존 스킬을 삭제한다. 대응하는 `jckim-` 스킬이 행동 시험을 통과한 뒤에 지운다. 설치 도구로 받은 스킬은 `.skill-lock.json` 기록도 함께 지워 업데이트 때 다시 생기지 않게 한다.

| 삭제 대상 | 대신 쓰는 것 |
|---|---|
| `ask-matt` | `jckim-using-harness` |
| `setup-matt-pocock-skills`, `jckim-harness-bootstrap` | `jckim-setup-harness` |
| `to-spec` | `jckim-shaping-requirements` |
| `to-tickets`, `wayfinder` | `jckim-writing-plans` |
| `implement`, `implement-spec`, `chief-of-staff` | `jckim-executing-plans` |
| `triage` | `docs/memory/issues` 기록 방식 |
| `tdd` | `jckim-test-driven-development` |
| `diagnosing-bugs` | `jckim-systematic-debugging` |
| `code-review` | `jckim-reviewing-code` |
| `domain-modeling` (활성 폴더와 `disabled/` 두 벌), `grill-with-docs` | `jckim-recording-decisions` |
| `~/.claude/skills/grilling` | `~/.agents/skills/grilling`과 내용이 같을 때만 삭제 |

남는 스킬 중 삭제 대상을 언급하는 것이 둘 있다. `codebase-design`은 `implement`를, `improve-codebase-architecture`는 `domain-modeling`을 언급한다. 삭제할 때 해당 문장을 확인해서 고치거나 그대로 둘지 정한다.

`grilling`, `grill-me`는 그대로 둔다. `loop-me`, `writing-fragments`, `writing-shape`, `improve-codebase-architecture`가 `grilling`을 부른다.

## 철학이 부딪히는 지점과 정리

| 부딪히는 지점 | 정리 |
|---|---|
| superpowers "멈추지 않고 실행" vs bootstrap "계획 승인 후 실행" | 승인은 실행 전 한 번. 그 뒤는 멈추지 않는다 |
| superpowers 마무리 메뉴 vs bootstrap "요청 없이 merge/push 금지" | 메뉴에서 고르는 것이 요청이다. 고르기 전에는 하지 않는다 |
| superpowers ledger vs bootstrap `index.json` | `index.json`에 `rulings`, `deferred`를 추가한다 |
| superpowers "한 번에 하나씩 질문" vs grilling "라운드당 전부" | grilling 방식을 따른다 |
| superpowers 계획 1개 = md 1개 vs bootstrap `index.json` + step 파일 | bootstrap 구조를 유지하고 step 내용만 보강한다 |
| superpowers worktree vs bootstrap "깨끗한 작업 트리, 기능 브랜치" | 기능 브랜치를 항상 worktree로 만든다. 원래 작업 트리는 건드리지 않는다 |
| "항상 스킬 먼저" vs 작은 변경 | `jckim-shaping-requirements` 안에 superpowers와 같은 출구를 둔다. 요청에 필요한 내용이 다 있으면 바로 수행하고 한 일을 말한다 |

## 추가로 확정한 것

- **PRD에 `Approaches` 섹션을 추가한다.**
- **하네스가 없는 저장소에서의 동작.** 진입 스킬은 모든 세션에 주입된다. 골격이 없는 저장소에서는 TDD·디버깅·완료 검증은 그대로 적용하고, PRD나 계획을 써야 하는 시점에 `jckim-setup-harness`를 실행할지 한 번 묻는다.
- **보여주기 원칙.** `jckim-shaping-requirements`에 넣는다. 화면, 배치, 흐름처럼 보는 것이 빠른 내용은 글로만 설명하지 않고 omp의 그림(svg)과 도표(mermaid)로 보여준다. 브라우저 서버는 쓰지 않는다.
- **골격 문서의 언어.** 골격 문서는 지금처럼 한국어로 두고 스킬만 영어로 쓴다.

## Current State

구현 전. `~/src/jckim-skills`의 `feature/skill-suite` 브랜치에 이 문서 추가와 `setup.sh` 삭제가 있고 커밋하지 않았다.

## References

- obra/superpowers: `~/src/superpowers` (`22f0b46`)
- 기존 스킬: `~/.agents/skills/jckim-harness-bootstrap/`
- omp 확장 로딩 문서: `omp://extension-loading.md`
