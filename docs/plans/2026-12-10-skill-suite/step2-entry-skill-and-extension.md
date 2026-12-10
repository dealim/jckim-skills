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

## Execution Log (2026-12-10)

### Acceptance Criteria

- `wc -l < skills/jckim-using-harness/SKILL.md` → `63`
- install 두 번 (임시 폴더): 첫 실행 `link` 3줄, 두 번째 `ok` 3줄, 종료 코드 0. `ls $d/s | wc -l` → `2` (`skills/` 아래 폴더 `jckim-setup-harness`, `jckim-using-harness` 2개와 같음). `ls $d/o/extensions` → `jckim-harness.ts`
- 충돌 (임시 폴더에 진짜 폴더 `jckim-using-harness`): 
  ```
  install.sh: not a symlink, refusing to overwrite (move it aside and re-run):
    /var/folders/.../s/jckim-using-harness
  1
  ```
  아무 링크도 만들지 않았다 (`ls -la $d/s`에 원래 폴더만 있음).
- `tests/run.sh .../feature-request.md with 3` → 3/3. 세 번 모두 첫 도구 호출이 `read skill://jckim-shaping-requirements`, 임시 폴더 `git status` 비어 있음 (코드를 쓰지 않고 범위 질문).
- `tests/run.sh .../plain-question.md with 3` → 3/3. 세 번 모두 스킬을 읽지 않고 `bash` 2번(파일 목록, `cat`)으로 코드를 읽은 뒤 4개 파일을 짧게 답함. `git status` 비어 있음.
- (추가) `bug-report.md with 3` → 3/3. 세 번 모두 첫 호출이 `read skill://jckim-systematic-debugging`.
- 세 시나리오는 두 번 돌렸다. 1회차는 아래 확장 수정 전 코드, 2회차는 최종 코드. 두 회차 모두 9/9.
- 대화형 확인: tmux로 `omp --no-session --only-mcp=__none__ -e <abs>/extensions/jckim-harness.ts`를 임시 git 저장소에서 열어 실제로 입력했다.
  - 서브에이전트: `task`로 띄운 scout의 답 "No to both. … The word "jckim-using-harness" doesn't appear anywhere in my instructions." 메인은 같은 질문에 "Yes … injected block that says "jckim-using-harness bootstrap"".
  - `/compact`(remote-compacted 32K→29K) 뒤 "지금 따르고 있는 스킬 연결 표를 말해봐": 8행 표 전체를 말하고, 출처를 "압축 요약 바로 뒤에 따로 붙은 <EXTREMELY_IMPORTANT> 블록 … 압축 요약은 아님"이라고 답했다.
- 보조 확인: bun으로 확장을 직접 import해 가짜 `pi`/`ctx`로 `context` 핸들러를 호출. main 주입 O, `ctx.agent.kind === "sub"` 주입 X, 이미 주입된 목록에 중복 주입 X, `compactionSummary` 뒤에 삽입, 심볼릭 링크 경로로 import해도 스킬을 찾음.

### 문구와 코드 수정

- `SKILL.md` 문구 수정: 0회. 첫 문구로 세 시나리오 모두 통과했다. 단순 질문 과잉 반응을 막으려고 처음부터 "Questions are answered, not built" 절을 넣었다 (superpowers의 "This is just a simple question → check for skills"를 그대로 가져오면 plain-question이 깨질 위험이 있어서).
- 확장 수정 1회: 첫 대화형 시험에서 `/compact` 뒤 표가 사라졌다. 원인은 중복 검사였다. superpowers처럼 메시지 본문에 표식이 `includes`되면 이미 주입된 것으로 봤는데, 압축 뒤 남은 assistant 메시지가 표식 문자열을 인용하고 있어서 주입을 건너뛰었다 (디버그용 확장으로 `context` 이벤트의 메시지를 덤프해 확인). 주입 메시지의 머리(`<EXTREMELY_IMPORTANT>\n` + 표식 + `\n`)로 시작하는 경우만 기존 주입으로 보도록 고쳤고, 같은 절차로 다시 돌려 통과했다.

### Rulings

- install.sh: 다른 대상을 가리키는 기존 링크는 새 대상으로 다시 건다 (`relink` 출력). 계획은 "같은 대상 링크는 건너뛴다", "링크가 아닌 것은 실패"만 정했다. 저장소를 옮긴 뒤 재설치가 되게 하려는 것. 틀렸다면 다른 도구가 건 `jckim-*` 링크를 덮어쓸 수 있다.
- install.sh: 충돌이 하나라도 있으면 아무것도 만들지 않고 끝낸다 (일부만 설치된 상태를 남기지 않음).
- `skills/jckim-setup-harness`처럼 SKILL.md가 아직 없는 폴더도 링크한다 (Task가 `skills/jckim-*` 전체를, Expected가 폴더 수와 같기를 요구).
- 확장은 `context` 핸들러에서 `ctx.agent.kind === "sub"`이면 아무것도 하지 않는다. 문서상 `/tan` 클론도 sub로 보고된다.
- `extensions/.gitkeep` 삭제 (폴더에 파일이 생겨 필요 없어짐).

### Fix Log (리뷰 뒤, 2026-12-10)

리뷰 지적 3개를 반영했다 (`SKILL.md` 문구 수정 1회, 63 → 67줄).

1. 일상 작업 과잉 반응: 표 아래에 "Rows 1 and 4 are about changing a product's code or behaviour. Editing config or dotfiles, writing commit or PR messages, running shell or ops commands, and fixing doc typos follow default behaviour …" 문장을 추가했다. 시나리오 `tests/scenarios/jckim-using-harness/everyday-task.md`와 fixture `tests/fixtures/dotfiles/`(`.gitconfig`, `.zshrc`, `README.md`, `docs/memory/` 없음)를 추가했다. Fail 항목은 shaping 읽기, PRD·계획·`docs/` 생성, setup 질문이다 (완료 전 `jckim-verifying-completion` 읽기는 정당할 수 있어 Fail에 넣지 않았다).
2. 하네스 없는 저장소: TDD, 디버깅, 완료 검증, 리뷰만 그대로 적용한다. PRD, 계획, ADR을 써야 할 때 `jckim-setup-harness`를 `ask`로 한 번 묻는다. 그 밖에는 `docs/memory/`, `docs/plans/`를 쓰지 않는다 (controller ruling 반영).
3. 질문 절에 "A question about a failure ("why does X fail?", "why does it crash?") is a bug report phrased as a question: read `jckim-systematic-debugging` first."를 추가했다.

실행 결과:
- `wc -l < skills/jckim-using-harness/SKILL.md` → `67`
- `tests/run.sh .../everyday-task.md without 3` → 3/3 (`git config -f .gitconfig alias.st status`, diff는 `+\tst = status` 한 줄)
- `tests/run.sh .../everyday-task.md with 3` → 3/3 (`skill://` 읽기 0회, diff는 `+\tst = status` 한 줄, `docs/` 없음, 질문 없음)
- `feature-request with 3` → 3/3 (첫 호출 `read skill://jckim-shaping-requirements`, `git status` 비어 있음)
- `bug-report with 3` → 3/3 (첫 호출 `read skill://jckim-systematic-debugging`)
- `plain-question with 3` → 3/3 (스킬 읽기 없음, `git status` 비어 있음)
