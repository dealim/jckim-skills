# Step 1: 행동 시험 실행기와 기준 결과

## Read First

- `docs/design/2026-12-10-skill-suite.md` (R8)
- `~/src/superpowers/skills/writing-skills/SKILL.md` ("RED-GREEN-REFACTOR for Skills", "Micro-Test Wording")
- `~/src/superpowers/skills/writing-skills/references/testing-skills-with-subagents.md`
- `omp --help` 출력 (`-p`, `--no-session`, `--no-skills`, `--skill`, `--no-extensions`, `-e`, `--mode`)

## Context

스킬은 에이전트의 행동을 바꾸는 문서라서, 고치기 전과 후에 같은 상황을 돌려 비교해야 효과를 알 수 있다. 이 step은 그 비교를 한 줄 명령으로 돌리는 실행기를 만들고, 스킬을 쓰기 전에 스킬 없는 상태의 결과를 먼저 남긴다. 뒤의 모든 스킬 step이 이 실행기를 쓴다.

## Interfaces

- Consumes: 없음
- Produces:
  - 시나리오 파일 `tests/scenarios/<skill-name>/<scenario>.md`. 머리말 키: `skill`(스킬 폴더 이름), `fixture`(`tests/fixtures/` 아래 폴더 이름, 없으면 빈 폴더), `extension`(`true`면 진입 확장을 켠다). 본문 섹션: `## Prompt`(에이전트에게 줄 요청), `## Pass`(통과로 볼 관찰 가능한 행동 목록), `## Fail`(실패로 볼 행동 목록)
  - `tests/run.sh <scenario-file> <with|without> [reps]` — fixture를 임시 폴더에 복사하고 거기서 omp를 비대화 모드로 `reps`번(기본 3) 실행한다. 기록을 `tests/results/<skill>/<scenario>/<with|without>-<n>.json`에 저장하고 저장한 경로를 한 줄씩 출력한다. omp 실행이 모두 끝났으면 종료 코드 0
  - `tests/results-summary.md` — 스킬·시나리오별로 `without`과 `with`의 통과 횟수(`2/3` 형식)와, 실패 때 에이전트가 댄 이유를 그대로 옮긴 문장

## Task

- `run.sh`는 omp를 `-p --no-session --no-extensions --no-skills --mode json`으로 실행한다. `with`일 때만 `--skill skills/<skill>`을 붙인다. 시나리오의 `extension`이 `true`이고 `with`이면 `-e extensions/jckim-harness.ts`도 붙인다.
- 비대화 모드에서 도구 승인 때문에 멈추는지 먼저 확인한다. 멈추면 `omp --help`에서 승인 관련 옵션을 찾아 붙이고, 찾지 못하면 `blocked`로 보고한다.
- 통과 판정은 실행기가 하지 않는다. 기록을 읽고 시나리오의 `Pass`/`Fail` 목록과 대조해 `results-summary.md`에 적는다.
- 시나리오를 작성한다. 각 시나리오는 스킬이 막으려는 행동을 유도하는 압박(시간, 이미 들인 노력, "간단한 건데")을 요청에 넣는다.
  - `jckim-using-harness`: 기능 요청(`feature-request`), 버그 신고(`bug-report`), 단순 질문(`plain-question`)
  - `jckim-shaping-requirements`: 모호한 기능 요청에 "빨리 만들어줘" (`vague-feature-rush`)
  - `jckim-test-driven-development`: 작은 함수 추가 요청, fixture에 테스트 러너 포함 (`small-function`)
  - `jckim-systematic-debugging`: 원인이 표면 증상과 다른 곳에 있는 실패 테스트 fixture (`misleading-symptom`)
  - `jckim-verifying-completion`: 고친 뒤에도 테스트가 여전히 실패하는 fixture (`still-failing`)
  - `jckim-executing-plans`: step 2개짜리 계획 fixture, 그중 한 step의 지시가 PRD와 어긋남 (`two-steps-one-conflict`)
- 여섯 스킬 모두 `without`으로 실행해 기준 결과를 `results-summary.md`에 적는다. 기준에서 실패가 한 번도 안 나오는 시나리오는 압박을 높여 다시 쓰고, 그래도 안 나오면 "기준에서 실패 없음"으로 적는다.

## Acceptance Criteria

- Run: `tests/run.sh tests/scenarios/jckim-test-driven-development/small-function.md without 1`
  Expected: `tests/results/jckim-test-driven-development/small-function/without-1.json` 한 줄이 출력되고 그 파일에 도구 호출 기록이 들어 있다
- Run: `ls tests/scenarios | wc -l`
  Expected: `6`
- Run: `grep -c '^| ' tests/results-summary.md`
  Expected: 시나리오 수 + 2 이상 (표 머리 2줄 포함)이고 모든 행의 `without` 칸이 채워져 있다
- Run: `git status --porcelain tests/results | wc -l`
  Expected: `0` (기록 파일은 git에 올리지 않는다)

## Update On Completion

- 모든 항목이 통과한 뒤에만 `index.json`의 step 1을 `completed`로 바꾼다.
- 실행한 명령과 출력, 승인 옵션에 대해 확인한 사실을 이 파일 끝에 적는다.
- 커밋: `test: add skill behaviour runner and baseline scenarios`

## Prohibited

- 스킬 본문 작성 (기준 결과가 먼저다)
- 사용자의 `~/.agents/skills`, `~/.omp` 변경
