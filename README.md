# jckim-skills

AI 코딩 에이전트(omp 등)용 `jckim-` 스킬 모음 저장소입니다.
스킬들은 저장소 골격(AGENTS.md 라우팅, `docs/memory`, `docs/plans`, Git 규칙)을 바탕으로 요구사항 정리부터 계획, 실행, 검증, 마무리까지의 개발 흐름을 안내합니다.

## 스킬 목록

| 스킬 | 언제 쓰나 |
|---|---|
| `jckim-using-harness` | 모든 세션 시작 시 자동 주입 |
| `jckim-setup-harness` | 저장소에 골격이 없을 때, 한 번 |
| `jckim-shaping-requirements` | 새 기능, 동작 변경 |
| `jckim-writing-plans` | 승인된 PRD가 있고 step이 여러 개일 때 |
| `jckim-executing-plans` | 승인된 계획 실행 |
| `jckim-test-driven-development` | 기능 구현, 버그 수정 |
| `jckim-systematic-debugging` | 버그, 테스트 실패, 예상 밖 동작 |
| `jckim-recording-decisions` | 설계나 실행 중 결정이 확정됐을 때 |
| `jckim-verifying-completion` | 완료·통과·수정됨이라고 말하기 직전 |
| `jckim-reviewing-code` | 리뷰를 요청할 때, 리뷰를 받았을 때 |
| `jckim-finishing-branch` | 모든 step 완료 후 |

## 설치

```bash
./install.sh
```

`~/.agents/skills`에 각 스킬의, `~/.omp/agent/extensions`에 `extensions/jckim-harness.ts`의 심볼릭 링크를 만듭니다.

## 저장소 구조

```text
skills/        jckim- 스킬 (스킬마다 폴더 하나)
extensions/    jckim-using-harness 본문을 세션에 주입하는 omp 확장
tests/         스킬 행동 시험 시나리오
docs/design/   설계 문서
install.sh     설치 스크립트
```

## 골격 위치

프로젝트 저장소에 설치되는 골격 파일(AGENTS.md, `.cursorrules`, `docs/memory`, `docs/plans` 등)은 `skills/jckim-setup-harness/template/`에 있습니다.
`jckim-setup-harness` 스킬이 이 폴더를 기준으로 대상 저장소에 골격을 설치합니다.
