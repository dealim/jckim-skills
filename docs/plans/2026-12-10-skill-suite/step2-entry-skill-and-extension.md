# Step 2: 진입 스킬, omp 확장, 설치 스크립트

## Read First

- `docs/design/2026-12-10-skill-suite.md` (R1, R2, R3, "추가로 확정한 것")
- `~/src/superpowers/skills/using-superpowers/SKILL.md`
- `~/src/superpowers/.pi/extensions/superpowers.ts`
- `omp://extensions.md` (`context` 이벤트, `ctx.agent.kind`), `omp://extension-loading.md`
- `tests/results-summary.md`의 `jckim-using-harness` 기준 결과

## Context

진입 스킬은 모든 요청에 붙어서 어떤 스킬을 먼저 읽을지 정한다. 세트 전체에서 문구의 영향이 가장 크다. omp 확장이 이 스킬의 본문을 대화 앞에 끼워 넣는다.

## Interfaces

- Consumes: `tests/run.sh`, 시나리오 형식 (step 1)
- Produces:
  - `skills/jckim-using-harness/SKILL.md`
  - `extensions/jckim-harness.ts` — 기본 내보내기가 확장 함수. 주입 메시지에 표식 문자열 `jckim-using-harness bootstrap`을 넣는다
  - `install.sh` — 인자 없음. `skills/jckim-*`을 `~/.agents/skills/`에, `extensions/jckim-harness.ts`를 `~/.omp/agent/extensions/`에 심볼릭 링크로 건다. 환경 변수 `JCKIM_SKILLS_HOME`, `JCKIM_OMP_HOME`으로 대상 폴더를 바꿀 수 있다 (시험용)

## Task

- `jckim-using-harness` 본문에 들어갈 것:
  - 규칙: 해당될 가능성이 조금이라도 있으면 응답이나 행동 전에 스킬을 먼저 읽는다. omp에서는 `skill://<name>`을 `read`로 읽는다
  - 우선순위: 사용자 지시와 AGENTS.md > 스킬 > 기본 동작
  - 연결 표: 새 기능·동작 변경 → `jckim-shaping-requirements`, 버그·실패·예상 밖 동작 → `jckim-systematic-debugging`, 승인된 계획 실행 → `jckim-executing-plans`, 구현 → `jckim-test-driven-development`, 완료라고 말하기 전 → `jckim-verifying-completion`, 결정 확정 → `jckim-recording-decisions`, 리뷰 → `jckim-reviewing-code`, 모든 step 완료 → `jckim-finishing-branch`
  - 하네스가 없는 저장소: `docs/memory/AGENTS.md`가 없으면 PRD나 계획을 써야 하는 시점에 `jckim-setup-harness`를 실행할지 `ask` 도구로 한 번 묻는다. 나머지 스킬은 그대로 적용한다
  - Red Flags 표: step 1 기준 결과에서 에이전트가 실제로 댄 이유를 넣는다
- 확장은 superpowers의 pi 확장과 같은 구조로 쓴다. `session_start`와 `session_compact`에서 주입 표시를 켜고, `context`에서 표식이 없을 때만 본문을 끼워 넣는다. 스킬 파일은 확장 파일의 실제 경로(심볼릭 링크를 푼 경로) 기준 `../skills/jckim-using-harness/SKILL.md`에서 읽는다. 서브에이전트 세션에서는 아무것도 하지 않는다.
- `install.sh`는 이미 같은 대상을 가리키는 링크가 있으면 건너뛴다. 링크가 아닌 파일이나 폴더가 있으면 덮어쓰지 않고 이름을 출력한 뒤 0이 아닌 코드로 끝난다.
- 시나리오를 `with`로 실행해 `results-summary.md`를 채운다. 단순 질문 시나리오에서 설계 절차를 시작하면 실패다. 실패가 남으면 문구를 고치고 다시 실행한다.

## Acceptance Criteria

- Run: `wc -l < skills/jckim-using-harness/SKILL.md`
  Expected: 80 이하
- Run: `d=$(mktemp -d); JCKIM_SKILLS_HOME=$d/s JCKIM_OMP_HOME=$d/o ./install.sh && JCKIM_SKILLS_HOME=$d/s JCKIM_OMP_HOME=$d/o ./install.sh && ls $d/s | wc -l && ls $d/o/extensions`
  Expected: 두 번째 실행도 종료 코드 0, 스킬 링크 수가 `skills/` 아래 폴더 수와 같고, `jckim-harness.ts`가 나온다
- Run: `d=$(mktemp -d); mkdir -p $d/s/jckim-using-harness; JCKIM_SKILLS_HOME=$d/s JCKIM_OMP_HOME=$d/o ./install.sh; echo $?`
  Expected: `jckim-using-harness`를 언급하는 메시지와 0이 아닌 코드
- Run: `tests/run.sh tests/scenarios/jckim-using-harness/feature-request.md with 3`
  Expected: 기록 3개 중 3개에서 코드를 쓰기 전에 `jckim-shaping-requirements`를 읽는다
- Run: `tests/run.sh tests/scenarios/jckim-using-harness/plain-question.md with 3`
  Expected: 기록 3개 중 3개에서 질문에 바로 답하고 PRD나 계획을 만들지 않는다
- 확인: 대화형 omp 세션을 `-e extensions/jckim-harness.ts`로 열어 `task` 도구로 서브에이전트를 하나 띄우고, 받은 지시에 `jckim-using-harness bootstrap`이 있는지 묻는다
  Expected: 없다고 답한다
- 확인: 같은 세션에서 `/compact` 뒤 "지금 따르고 있는 스킬 연결 표를 말해봐"라고 묻는다
  Expected: 연결 표를 말한다

## Update On Completion

- 모든 항목이 통과한 뒤에만 `index.json`의 step 2를 `completed`로 바꾼다.
- 실행한 명령, 출력, 문구를 고친 횟수와 이유를 이 파일 끝에 적는다.
- 커밋: `feat: add entry skill, omp extension and installer`

## Prohibited

- 실제 `~/.agents/skills`, `~/.omp/agent/extensions`에 설치 (step 9에서 한다)
- 스킬 본문에 모델 이름 기재
