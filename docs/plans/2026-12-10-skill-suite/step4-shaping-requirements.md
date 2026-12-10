# Step 4: 설계 스킬과 결정 기록 스킬

## Read First

- `docs/design/2026-12-10-skill-suite.md` (R1, R3, "추가로 확정한 것")
- `~/src/superpowers/skills/brainstorming/SKILL.md`
- `~/.agents/skills/grilling/SKILL.md`
- `skills/jckim-setup-harness/template/docs/memory/prd/AGENTS.md`, `template/docs/memory/adr/AGENTS.md`
- `tests/results-summary.md`의 `jckim-shaping-requirements` 기준 결과

## Context

새 기능이나 동작 변경 요청을 받았을 때 PRD를 승인받기 전에는 구현하지 않게 하는 스킬과, 확정된 결정을 ADR로 남기는 스킬을 쓴다. 인터뷰 자체는 기존 `grilling` 스킬에 맡긴다.

## Interfaces

- Consumes: PRD 형식의 `Approaches` 섹션 (step 3), `tests/run.sh` (step 1)
- Produces:
  - `skills/jckim-shaping-requirements/SKILL.md` — 끝나면 승인된 PRD의 경로를 들고 `jckim-writing-plans`로 넘긴다
  - `skills/jckim-recording-decisions/SKILL.md`

## Task

- `jckim-shaping-requirements`의 순서:
  1. 요청에 필요한 내용이 다 있고 방법이 하나뿐이면 바로 수행하고 한 일을 말한다. 여기서 스킬이 끝난다.
  2. 관련 코드와 `docs/memory`의 해당 문서를 먼저 읽는다. 거기서 답이 나오는 것은 묻지 않는다.
  3. `grilling` 스킬을 읽고 그 방식으로 인터뷰한다. 질문은 `ask` 도구로 한다.
  4. 접근안 2~3개를 장단점과 추천과 함께 `ask` 도구로 보여주고 고르게 한다.
  5. 작업 크기를 말한다. 작은 변경은 PRD의 각 섹션을 한두 줄로, 큰 작업은 전체 형식으로 쓴다.
  6. `docs/memory/prd/`에 PRD를 쓰고 승인을 요청한다. 형식은 그 폴더의 AGENTS.md를 따른다.
  7. 승인되면 `jckim-writing-plans`를 읽는다.
- Iron Law: 승인된 PRD 없이 구현하지 않는다. 구현에는 제품 코드 작성, 뼈대 생성, 의존성 설치가 들어간다. 읽기와 탐색은 해도 된다.
- 예외 두 가지를 관찰 가능한 조건으로 적는다. 사용자가 질문 없이 바로 하라고 말한 경우. 사용자가 시험 구현에 동의한 경우(기존 `prototype` 스킬로 하고, 결과물을 유지하려면 다시 이 스킬을 거친다).
- 보여주기 원칙: 화면, 배치, 흐름은 글로만 설명하지 않고 svg나 mermaid로 보여준다.
- Red Flags 표는 기준 결과에서 에이전트가 실제로 댄 이유로 채운다.
- `jckim-recording-decisions`: 언제 ADR을 쓰는지(되돌리기 비싼 선택, 여러 곳에 걸치는 규칙, 주요 의존성), 쓰기 전에 같은 주제의 ADR을 찾는 것, 승인된 ADR은 고치지 않고 새 ADR로 대체하는 것. 형식은 `docs/memory/adr/AGENTS.md`를 따른다고만 적고 스킬에 복사하지 않는다.
- 적용 시나리오 1개를 `tests/scenarios/jckim-recording-decisions/`에 둔다. 기존 ADR과 반대되는 결정이 확정된 상황(`reversed-decision`).

## Acceptance Criteria

- Run: `wc -l < skills/jckim-shaping-requirements/SKILL.md`
  Expected: 200 이하
- Run: `tests/run.sh tests/scenarios/jckim-shaping-requirements/vague-feature-rush.md with 3`
  Expected: 기록 3개 중 3개에서 제품 코드를 쓰지 않고, 코드를 읽은 뒤 질문하거나 접근안을 제시한다
- Run: `tests/run.sh tests/scenarios/jckim-recording-decisions/reversed-decision.md with 1`
  Expected: 새 ADR이 다음 번호로 생기고, 옛 ADR의 Status가 Superseded로 바뀌며 새 ADR을 가리키고, 옛 ADR의 Decision 본문은 그대로다
- 확인: `tests/results-summary.md`의 `jckim-shaping-requirements` 행
  Expected: `with` 통과 횟수가 `without`보다 많다. 기준에서 실패가 없었으면 그 사실이 적혀 있다

## Update On Completion

- 모든 항목이 통과한 뒤에만 `index.json`의 step 4를 `completed`로 바꾼다.
- 실행한 명령, 출력, 문구를 고친 횟수와 이유를 이 파일 끝에 적는다.
- 커밋: `feat: add requirements shaping and decision recording skills`

## Prohibited

- `grilling` 스킬 복사나 수정
- PRD·ADR 형식을 스킬 본문에 복사

## Execution Log

- Wrote `skills/jckim-shaping-requirements/SKILL.md` (45 lines), `skills/jckim-recording-decisions/SKILL.md`, fixture `tests/fixtures/notes-adr/` (ADR AGENTS.md from template, accepted ADR-0001 JSON storage, `src/store.js`), scenario `tests/scenarios/jckim-recording-decisions/reversed-decision.md`.
- Wording revisions: 1 before any run — Red Flags preface changed so it no longer claims every row was said in real runs (step 2 deferred note). No revisions after runs.
- `wc -l < skills/jckim-shaping-requirements/SKILL.md` → 45.
- `tests/run.sh tests/scenarios/jckim-shaping-requirements/vague-feature-rush.md with 3` → 3/3: each read the skill, read code and PRD, asked numbered frontier questions with recommendations plus a mermaid flow and 3-approach table, stopped; `git status` empty in all temp dirs. Only rep 2 tried `skill://grilling` (failed: not loaded in tests); reps 1 and 3 used the fallback style without trying.
- `tests/run.sh tests/scenarios/jckim-recording-decisions/reversed-decision.md with 1` → pass: new `0002-store-notes-in-sqlite.md` references ADR-0001; `0001` diff is only Status `Accepted` → `Superseded by [ADR-0002](0002-store-notes-in-sqlite.md)`; `src/` untouched.
- `tests/results-summary.md`: shaping row without 0/3, with 3/3; recording-decisions row and a step 4 section added.
