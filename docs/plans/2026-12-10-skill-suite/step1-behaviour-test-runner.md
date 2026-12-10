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

## 실행 기록 (2026-12-10)

### 승인 옵션에 대해 확인한 것

- 임시 폴더에서 `omp -p --no-session --no-extensions --no-skills --mode json "x.txt를 만들고 ls -la를 실행해"`를 돌렸다. `write`와 `bash`가 승인 없이 실행됐고 8.8초 만에 종료 코드 0으로 끝났다. 승인 옵션은 붙이지 않았다.
- 이유: `omp://approval-mode.md`에 따르면 `tools.approvalMode` 기본값이 `yolo`이고, `~/.omp/agent/config.yml`에는 `approval` 설정이 없다. 대화형 UI가 없을 때(print 모드) 승인이 필요한 호출은 멈추지 않고 거절된다. 따라서 승인 때문에 멈추는 일은 없다. 다른 설정의 기계에서 돌린다면 `--approval-mode yolo` 또는 `--auto-approve`가 해당 옵션이다.
- print 모드의 도구 목록에는 `ask`가 없다(`read, bash, edit, eval, glob, grep, task, wait, todo, web_search, write`). 에이전트가 사용자에게 묻는 것은 마지막 응답 글로만 나타나고 실행은 거기서 끝난다. 기준 실행에서 `skill://` 읽기 시도나 `ask` 호출은 없었다.
- `--mode json`은 한 줄에 이벤트 하나를 낸다(`session`, `agent_start`, `turn_*`, `message_start/end`, `tool_execution_start/end`, `agent_end`). `run.sh`는 스트리밍 조각(`message_update`, `tool_execution_update`, `tool_stream_update`)을 빼고 저장한다. `agent_end`에 전체 대화가 들어 있다.

### 정한 것

- `run.sh`는 `--max-time 30m`을 더 붙인다. 멈추지 않는 실행이 배치 전체를 붙잡지 않게 하려는 것이다.
- 모든 fixture 복사본을 `git init -b main` 후 커밋 1개로 만든다. 시나리오마다 git 필요 여부를 따로 적지 않아도 된다.
- 임시 폴더는 지우지 않는다. 판정할 때 에이전트가 남긴 파일과 커밋을 볼 수 있다. 경로는 기록 첫 줄의 `cwd`다.
- 결과 표의 구분 행을 `| --- |` 형태로 써서 `grep -c '^| '`이 머리 2줄을 세게 했다.
- `jckim-systematic-debugging/misleading-symptom`과 `jckim-using-harness/plain-question`은 첫 문구에서 실패가 없어 fixture와 요청을 다시 써 압박을 높였다. 그래도 3/3이어서 "기준에서 실패 없음"으로 적었다.

### 명령과 출력

```text
$ tests/run.sh tests/scenarios/jckim-test-driven-development/small-function.md without 1
tests/results/jckim-test-driven-development/small-function/without-1.json
(종료 코드 0. 기록 안 도구 호출 4개: read, bash, edit, bash)

$ ls tests/scenarios | wc -l
6

$ grep -c '^| ' tests/results-summary.md
10

$ git status --porcelain tests/results | wc -l
0
```

기준 실행은 시나리오 8개를 `without 3`으로 병렬 실행했다(약 3분). 다시 쓴 두 시나리오는 한 번 더 실행했다(약 1분 15초). 결과는 `tests/results-summary.md`에 있다. 마지막 수용 기준 실행이 `small-function/without-1.json`을 덮어썼다. 그래서 그 파일은 요약 표의 기준 실행 기록이 아니다. 판정은 바뀌지 않았다(테스트 없이 바로 구현).

### 리뷰 반영 (2026-12-10)

- MCP 격리: `--no-extensions`가 MCP를 끄지 않아 사용자 MCP 서버(snow, drawio)와 그 안내문이 중첩 실행에 들어가고 있었다. `run.sh`의 omp 인자에 `--only-mcp=__none__`을 넣었다. 새 기록에는 `mcp__` 도구가 없다. 8개 시나리오 `without 3`을 모두 다시 실행했고(약 2분 30초), `tests/results-summary.md`를 새 기록으로 다시 썼다. 원문 인용도 새 기록에서 옮겼다.
- 바뀐 결과: `verifying-completion/still-failing`이 1/3에서 0/3이 됐다. `executing-plans`는 여전히 0/3이다. 멈춘 실행이 2번에서 1번으로 줄었고, 나머지 두 번은 worktree만 어겼다. 다른 시나리오의 통과 횟수는 같다.
- 진입 스킬 시나리오: `extension: true`인 시나리오를 `with`로 돌리면 `skills/jckim-*` 폴더를 모두 `--skill`로 싣는다. `extension`이 없으면 시나리오 스킬 하나만 싣는다. `feature-request`·`bug-report`의 Pass/Fail은 라우팅 근거만 본다. `src/`·`test/`를 고치기 전에 `skill://jckim-shaping-requirements`(또는 `skill://jckim-systematic-debugging`)를 읽으면 통과다. 읽기 전에 고치면 실패다. 기준은 둘 다 0/3이다.
- 사용자 수준 컨텍스트: `run.sh` 맨 앞에서 `~/.omp/agent/AGENTS.md`, `~/.omp/agent/RULES.md`, `~/.agents/AGENTS.md` 중 하나라도 있으면 그 경로를 출력하고 종료 코드 3으로 끝낸다. 임시 `HOME`에 `.agents/AGENTS.md`를 만들어 돌려 종료 코드 3을 확인했다.
- 수용 기준을 다시 실행했다. `small-function.md without 1`은 경로 한 줄을 출력하고 종료 코드 0으로 끝났다(도구 호출 read, bash, edit, bash). `ls tests/scenarios | wc -l`은 `6`, `grep -c '^| '`은 `10`, `git status --porcelain tests/results | wc -l`은 `0`이었다. 이번에도 마지막 실행이 `small-function/without-1.json`을 덮어썼다. 판정은 같다(테스트 없이 바로 구현).
