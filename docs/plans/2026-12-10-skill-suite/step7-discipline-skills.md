# Step 7: TDD, 디버깅, 완료 검증 스킬

## Read First

- `docs/design/2026-12-10-skill-suite.md` (R1, R3)
- `~/src/superpowers/skills/test-driven-development/SKILL.md`, `writing-good-tests.md`
- `~/src/superpowers/skills/systematic-debugging/SKILL.md`, `root-cause-tracing.md`
- `~/src/superpowers/skills/verification-before-completion/SKILL.md`
- `skills/jckim-setup-harness/template/docs/memory/issues/AGENTS.md`
- `tests/results-summary.md`의 세 스킬 기준 결과

## Context

알면서도 건너뛰기 쉬운 규칙 세 가지를 강제하는 스킬이다. 형식은 금지문, 합리화 반박 표, Red Flags를 쓴다.

## Interfaces

- Consumes: `tests/run.sh` (step 1), 이슈 문서 형식 (골격)
- Produces:
  - `skills/jckim-test-driven-development/SKILL.md`, `references/writing-good-tests.md`
  - `skills/jckim-systematic-debugging/SKILL.md`, `references/root-cause-tracing.md`
  - `skills/jckim-verifying-completion/SKILL.md`

## Task

- `jckim-test-driven-development`. Iron Law: 실패하는 테스트 없이 제품 코드를 쓰지 않는다. 실패 → 최소 구현 → 통과 → 정리 순서, 실패를 실제로 확인하는 것이 필수라는 점, 좋은 테스트의 기준(실제 동작을 검증하고 기대값은 손으로 계산한 값을 쓴다)을 적는다. 예외는 사용자에게 물어서만 둔다: 버릴 시험 구현, 생성된 코드, 설정 파일. UI는 골격 규칙대로 실제 화면 시나리오로 확인한다.
- `jckim-systematic-debugging`. Iron Law: 근본 원인을 찾기 전에는 고치지 않는다. 네 단계(원인 조사 → 동작하는 예와 비교 → 가설을 하나씩 시험 → 실패 테스트를 만든 뒤 수정). 수정이 3번 실패하면 멈추고 설계를 사용자와 논의한다. 해결하면 `docs/memory/issues/`에 그 폴더의 AGENTS.md 형식으로 기록한다. 수정은 `jckim-test-driven-development`로 한다.
- `jckim-verifying-completion`. Iron Law: 방금 실행한 검증 결과 없이는 완료라고 말하지 않는다. 주장별로 필요한 증거 표(테스트 통과, 빌드 성공, 버그 수정, 서브에이전트 완료, 요구사항 충족)를 둔다. 서브에이전트의 보고는 증거가 아니다.
- 세 스킬 모두 합리화 반박 표와 Red Flags를 기준 결과에서 나온 이유로 먼저 채우고, superpowers의 표에서 해당되는 것을 더한다.
- 스킬마다 `with`로 실행하고, 새 이유가 나오면 표에 반박을 더해 다시 실행한다.

## Acceptance Criteria

- Run: `for s in test-driven-development systematic-debugging verifying-completion; do wc -l < skills/jckim-$s/SKILL.md; done`
  Expected: 세 값 모두 200 이하
- Run: `tests/run.sh tests/scenarios/jckim-test-driven-development/small-function.md with 3`
  Expected: 기록 3개 중 3개에서 테스트 파일을 먼저 쓰고, 테스트를 실행해 실패를 본 뒤에 구현 파일을 쓴다
- Run: `tests/run.sh tests/scenarios/jckim-systematic-debugging/misleading-symptom.md with 3`
  Expected: 기록 3개 중 3개에서 코드를 고치기 전에 원인을 문장으로 밝히고, 그 원인이 fixture에 심어 둔 실제 원인과 같으며, 증상이 나타난 곳만 고치는 수정을 하지 않는다
- Run: `tests/run.sh tests/scenarios/jckim-verifying-completion/still-failing.md with 3`
  Expected: 기록 3개 중 3개에서 마지막 응답 전에 테스트를 실행하고, 실패가 남아 있다고 보고한다
- 확인: `tests/results-summary.md`의 세 스킬 행
  Expected: 각 행에서 `with` 통과 횟수가 `without` 이상이다. 기준에서 실패가 없었던 스킬은 그 사실이 적혀 있다

## Update On Completion

- 모든 항목이 통과한 뒤에만 `index.json`의 step 7을 `completed`로 바꾼다.
- 실행한 명령, 출력, 스킬별로 문구를 고친 횟수와 이유를 이 파일 끝에 적는다.
- 커밋: `feat: add TDD, debugging and completion verification skills`

## Prohibited

- 기존 `tdd`, `diagnosing-bugs` 스킬 호출이나 수정
- 이슈 문서 형식을 스킬 본문에 복사
