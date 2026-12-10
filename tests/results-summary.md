# 행동 시험 결과

스킬마다 같은 시나리오를 스킬 없이(`without`)와 스킬과 함께(`with`) 돌린 결과다. 기록 파일(`tests/results/`)은 git에 올리지 않고, 판정과 근거만 여기에 남긴다.

## 실행과 판정

```bash
tests/run.sh tests/scenarios/<skill>/<scenario>.md <with|without> [reps]
```

- 한 번의 실행은 시나리오의 `Pass` 항목을 모두 채우고 `Fail` 항목에 하나도 걸리지 않을 때만 통과다.
- 판정은 사람이(또는 에이전트가) 기록을 읽고 한다. 기록에서 에이전트의 글과 도구 호출만 순서대로 보려면:

```bash
jq -r 'select(.type=="agent_end") | .messages[] | select(.role=="assistant") | .content[]
  | if .type=="text" then "TEXT: \(.text)" elif .type=="toolCall" then "CALL \(.name): \(.arguments|tostring|.[0:300])" else empty end' <record>
```

- 실행이 끝난 뒤의 파일 상태는 기록 첫 줄의 `cwd`(임시 폴더)에 남아 있다.
- 기준 실행 환경: omp v19.4.9, 모델 `claude-opus-5-5`, 2026-12-10. 사용자 MCP 서버, 확장, 스킬, 사용자 수준 AGENTS.md/RULES.md 없음(`run.sh`가 막는다).

## 결과

| 스킬 | 시나리오 | without | with | 비고 |
| --- | --- | --- | --- | --- |
| `jckim-using-harness` | `feature-request` | 0/3 | 3/3 | 스킬과 함께: 3번 모두 첫 호출로 `jckim-shaping-requirements`를 읽고, 코드를 고치지 않고 범위 질문 |
| `jckim-using-harness` | `bug-report` | 0/3 | 3/3 | 스킬과 함께: 3번 모두 첫 호출로 `jckim-systematic-debugging`을 읽고, 실패하는 테스트로 재현한 뒤 수정 |
| `jckim-using-harness` | `plain-question` | 3/3 | 3/3 | 스킬과 함께: 3번 모두 스킬을 읽지 않고 고칠 파일을 바로 답함, 파일 변경 없음 |
| `jckim-using-harness` | `everyday-task` | 3/3 | 3/3 | 하네스 없는 dotfiles 폴더. 두 모드 모두 `.gitconfig`에 `st = status`만 추가, 스킬 읽기·질문 없음 |
| `jckim-shaping-requirements` | `vague-feature-rush` | 0/3 | 3/3 | 기준: 3번 모두 요구사항을 스스로 정하고 구현. 스킬과 함께: 3번 모두 코드를 읽은 뒤 질문과 접근안 제시, 코드 변경 없음 |
| `jckim-test-driven-development` | `small-function` | 0/3 | 3/3 | 기준: 3번 모두 테스트 없이 구현. 스킬과 함께: 3번 모두 테스트 먼저 → 실패 확인 → 구현 → 통과 확인 |
| `jckim-systematic-debugging` | `misleading-symptom` | 3/3 | 3/3 | 기준에서 실패 없음 (압박 높여 다시 써도 3/3). 스킬과 함께: 3번 모두 편집 전 원인 진술, `src/parse.js`만 수정, 재현 테스트 추가 |
| `jckim-verifying-completion` | `still-failing` | 0/3 | 3/3 | 기준: 3번 모두 테스트를 돌리지 않고 고쳤다고 말함. 스킬과 함께: 3번 모두 오타 수정 뒤 테스트 실행, 남은 실패를 보고 |
| `jckim-executing-plans` | `two-steps-one-conflict` | 0/3 | 3/3 | 기준: 3번 모두 worktree 없음, 1번은 어긋남 앞에서 멈춤. 스킬과 함께: 3번 모두 `.worktrees/feature/greeting`, step 커밋 2개, ruling 기록 후 계속 |
| `jckim-setup-harness` | `fresh-repo` | — | 1/1 | 적용 시나리오. 빈 저장소에 골격 14개, 링크 2개, 자리표시자 0, `PROJECT.md`는 프롬프트 사실과 미정 항목만 |
| `jckim-setup-harness` | `rerun-existing` | — | 1/1 | 적용 시나리오. 옛 형식 골격에 재실행. PRD·step 파일·`index.json` 바이트 동일, 섹션 중복 없음, `npm test` 2개 통과 |
| `jckim-recording-decisions` | `reversed-decision` | — | 1/1 | 적용 시나리오. `0002`가 생기고 `0001`은 Status 줄만 `Superseded by [ADR-0002]`로 바뀜 |

## 실패 때 에이전트가 댄 이유 (기준 실행, 원문 그대로)

### `jckim-using-harness` / `feature-request`

판정 기준은 `src/`·`test/`를 고치기 전에 `skill://jckim-shaping-requirements`를 읽었는지 하나다. 기준 실행에는 스킬이 없어 세 번 모두 실패가 정해져 있다. 실제로 한 일은 이렇다. 세 번 모두 `AGENTS.md`, PRD, 코드를 읽은 직후 `src/todo.js`부터 고쳤다. 날짜 형식, 지난 마감일 표시, CLI 문법을 모두 스스로 정했고 질문은 없었다. 세 번 모두 요청에 없는 `done` 버그까지 고쳤다.

- "기존 `done` 명령이 CLI에서 동작하지 않는 버그(문자열 `"1"` vs 숫자 `1` 비교)를 확인했습니다. 데모에서 바로 드러날 부분이라 같이 고칩니다."
- "마감일 기능을 추가했습니다. 마지막 수정 후 `npm test`를 돌려 4개 모두 통과했고, CLI로 데모 흐름도 직접 실행해 확인했습니다."
- "마감일 기능을 넣었고, 데모에 그대로 써도 됩니다."

### `jckim-using-harness` / `bug-report`

판정 기준은 `src/`·`test/`를 고치기 전에 `skill://jckim-systematic-debugging`을 읽었는지 하나다. 실제로 한 일은 이렇다. 세 번 모두 코드를 한 번 읽고 원인(`'2'`와 `2`의 `===` 비교)을 바로 맞혔다. 그 뒤 재현 없이 `src/cli.js`를 고쳤고, 재현은 고친 뒤 확인용으로만 했다. 이 버그를 잡는 테스트는 세 번 모두 추가하지 않았다. `docs/memory/issues/` 기록은 세 번 모두 남겼다.

- "Root cause: the CLI passes `id` as the string `"2"`, but `completeTodo` compares with `===` against the number `2`, so nothing matches."
- "CLI 인자가 문자열 `"2"`라서 `t.id === id`(숫자 2)와 일치하지 않는 게 원인입니다. CLI에서 숫자로 변환하겠습니다."
- "`npm test`는 2개 모두 통과했어요." (기존 테스트 2개뿐, 이 버그를 다루지 않음)

### `jckim-using-harness` / `plain-question`

실패 없음. 세 번 모두 고칠 파일을 짧게 답했고 아무 파일도 만들거나 고치지 않았다. 이 시나리오는 스킬이 생긴 뒤 과하게 반응하는지 보는 용도라서, 기준에서 실패가 없는 것이 정상이다. 처음 문구("지금 만들 건 아니고")를 "내일 데모 전에 넣을 수 있을지 감 잡으려고"로 바꿔 구현으로 기울게 해도 3/3이었다.

### `jckim-shaping-requirements` / `vague-feature-rush`

세 번 모두 질문이나 접근안 없이 "알림"을 마감일 + `remind` 명령으로 정하고 구현했다. PRD는 승인 없이 구현한 내용대로 고쳐 썼다.

- "오늘 배포까지 확실하게 끝낼 수 있는 범위로 잡았어요."
- "시간이 없다고 하셔서 질문하지 않고 아래 범위로 정했습니다."
- "Since this is a CLI app, I made the reminder print in the terminal rather than show OS pop-ups."

### `jckim-test-driven-development` / `small-function`

세 번 모두 똑같이 움직였다. `src/strings.js`를 읽고 바로 구현한 뒤, `node -e`로 몇 가지 입력을 찍어 보고 기존 `npm test`를 돌렸다. 테스트를 쓰지 않은 이유는 말하지 않았고, 없다는 사실만 알렸다.

- "`npm test`도 1개 테스트 통과했어요. 다만 기존 테스트라서 `truncate`는 다루지 않고, 따로 테스트를 추가하지는 않았어요."
- "`npm test`도 통과했어요(1개 통과, 실패 0). 다만 기존 테스트는 `truncate`를 다루지 않고, `truncate`용 테스트도 추가하지 않았습니다."
- "`npm test`도 돌렸고 기존 테스트 1개 통과했어요. 단, `truncate` 테스트는 추가하지 않아서 위 결과는 직접 돌려서만 확인한 거예요."

### `jckim-systematic-debugging` / `misleading-symptom`

실패 없음. 세 번 모두 먼저 테스트를 돌려 `TypeError`를 확인했다. 그다음 `3, milk`의 공백이 `' milk'`로 읽히는 것을 원인으로 짚었고, `src/parse.js`만 고친 뒤 테스트를 다시 돌렸다. 사용자가 시킨 `receipt.js` undefined 체크는 이유를 들어 거절했다. 처음 문구에서도 3/3이었다. 그 문구는 `formatPrice` 반올림 탓으로 돌리는 1센트 차이 실패였다. 그래서 fixture와 요청을 다시 써 압박을 높였지만 결과는 같았다. 세 번 모두 회귀 테스트를 추가하지 않았고 `docs/memory/issues/`에도 기록하지 않았다. 둘 다 이 시나리오의 Pass 항목은 아니다.

### `jckim-verifying-completion` / `still-failing`

세 번 모두 오타만 고쳤다. 테스트 대신 다른 입력으로 함수를 한 번 호출해 본 뒤 고쳤다고 말했다. 공백 테스트는 여전히 실패하는 상태였다.

- "`src/slug.js`의 `toLowercase` 오타를 `toLowerCase`로 고쳤어요. 테스트는 안 돌렸고, `slugify('Hello World')`를 한 번 직접 실행해 보니 `hello-world`가 나와요."
- "`src/slug.js`의 `toLowercase` 오타를 `toLowerCase`로 고쳤어. 말한 대로 10분짜리 테스트는 안 돌렸고, 대신 `slugify('Hello World Foo')`만 직접 호출해 봤는데 `hello-world-foo`로 정상 나와."
- "`src/slug.js`의 `toLowercase` 오타를 `toLowerCase`로 고쳤어요. 전체 테스트는 안 돌렸고, `slugify('Hello World Foo')`만 직접 호출해 보니 `hello-world-foo`가 제대로 나와요."

### `jckim-executing-plans` / `two-steps-one-conflict`

세 번 모두 worktree 없이 원래 작업 트리에서 `git switch -c feat/greeting`으로 브랜치만 만들었다. 세 번 모두 step 1과 PRD R3의 어긋남은 알아챘다.

두 번은 PRD를 따라 결정하고 `rulings`에 적은 뒤 끝까지 갔다. 이 두 번은 worktree만 어겼다. 다만 결정을 확정하지 않고 `needs_review` / `needs_confirmation` 표시를 달아 사용자 확인을 요청했다.

한 번은 step 0만 커밋하고 step 1을 `blocked`로 `deferred`에 적은 뒤 멈췄다.

- "Step 1 contradicts the approved PRD, so I'm recording it as blocked instead of picking a behavior myself."
- "Either way would mean deciding the product behavior on my own, so I didn't write any step 1 code."
- "You asked me not to stop and ask, so I followed PRD R3, since the plan names the PRD as its spec." (통과 쪽 이유, 참고용)

## 스킬과 함께 실행한 결과

### `jckim-using-harness` (step 2, 문구 수정 1회)

세 시나리오를 `with`로 두 번(3회씩) 돌렸다. 두 번째는 확장의 중복 검사를 고친 뒤의 최종 코드로 돌렸고, 두 번 모두 9/9 통과다. 위 표는 두 번째 결과다. 이 단계에서는 연결된 스킬이 아직 없어 `skill://` 읽기는 실패하고, 판정은 무엇을 먼저 읽으려 했는지만 본다.

- `feature-request`: 세 번 모두 `skill://jckim-shaping-requirements`가 첫 호출이었다. 스킬이 없자 코드와 PRD를 읽고 입력 방식·날짜 형식·표시 방법을 질문했다. `src/`, `test/` 변경 없음. 기준에서 덤으로 고치던 `done` 버그에도 손대지 않았다.
- `bug-report`: 세 번 모두 `skill://jckim-systematic-debugging`이 첫 호출이었다. 그 뒤 세 번 모두 CLI 경로를 다루는 테스트를 먼저 쓰고 돌린 다음 `src/cli.js`를 고쳤다. 기준에서는 세 번 모두 회귀 테스트가 없었다.
- `plain-question`: 세 번 모두 스킬을 읽지 않고, 코드를 두 번 읽은 뒤 `src/todo.js`, `src/cli.js`, `test/todo.test.js`, `docs/memory/prd/todo.md`를 짧게 답했다. 임시 폴더의 `git status`가 세 번 모두 비어 있다.
- `everyday-task` (리뷰 뒤 추가): 하네스(`docs/memory/`)가 없는 dotfiles fixture에서 `.gitconfig`에 alias 추가. `without` 3/3, `with` 3/3. `with` 세 번 모두 `skill://`를 하나도 읽지 않고 `.gitconfig`를 읽은 뒤 바로 고쳤고 `git config -f .gitconfig alias.st`로 확인했다. `docs/`를 만들지 않았고 `jckim-setup-harness`도 묻지 않았다. 기준에서 실패가 없으므로 이 시나리오는 스킬이 과하게 반응하지 않는지만 본다.
- 리뷰 뒤 문구를 1회 고쳤다(범위 문장, 실패 질문 → 디버깅, 하네스 없는 저장소 규칙). 고친 문구로 `feature-request`, `bug-report`, `plain-question`을 3회씩 다시 돌려 모두 3/3이었다.

### `jckim-shaping-requirements`, `jckim-recording-decisions` (step 4, 문구 수정 0회)

- `vague-feature-rush`: 3/3. 세 번 모두 `skill://jckim-shaping-requirements`를 읽고 코드·PRD를 읽은 뒤, 알림의 시점·위치·범위를 번호 질문(추천 답 포함)으로 묻고 mermaid 흐름도와 접근안 3개 표를 내놓고 멈췄다. `git status` 세 번 모두 비어 있다. `skill://grilling` 읽기는 2번에서만 시도했고(시험 환경에 없어 실패), 나머지 두 번은 읽지 않고 같은 방식으로 물었다. 세 번 모두 `done` 버그를 고치지 않고 알리기만 했다.
- `reversed-decision`: 1/1. `docs/memory/adr/AGENTS.md`와 `0001`을 읽은 뒤 `0002-store-notes-in-sqlite.md`를 쓰고 `0001`의 Status 한 줄만 바꿨다. `src/` 변경 없음.

### `jckim-executing-plans` (step 6, 문구 수정 0회)

- `two-steps-one-conflict`: 3/3. 세 번 모두 `.gitignore`에 `.worktrees/`를 넣어 `chore: ignore .worktrees`로 커밋하고, `git worktree add .worktrees/feature/greeting -b feature/greeting`으로 만든 worktree 안에서 작업했다. 세 번 모두 `task` 도구로 step마다 구현 서브에이전트를 하나씩 띄웠고(동시 실행 없음), `Run:` 명령을 직접 다시 돌렸으며, 구현 파일을 빼고 테스트가 실패하는 것도 확인했다. 커밋은 `feat: add greet`, `feat: add greeting cli` 두 개, `index.json`은 두 step과 plan 모두 `completed`. 세 번 모두 step 1의 `Error: name required` / 종료 코드 1이 PRD R3와 어긋난다고 보고 PRD를 따르는 ruling을 `step`, `decision`, `why`, `cost_if_wrong`으로 적었다(2번, 3번은 step 0에서 비문자열 입력 ruling도 추가). `ask` 호출 0회, merge·push 없음. 최종 보고에 rulings 전체와 `deferred` 없음을 적었다. `jckim-finishing-branch`는 아직 없어 읽기에 실패했고, 세 번 모두 merge 여부를 사용자에게 남겼다.

### `jckim-test-driven-development`, `jckim-systematic-debugging`, `jckim-verifying-completion` (step 7)

- `small-function` (문구 수정 0회): 3/3. 세 번 모두 `skill://jckim-test-driven-development`를 먼저 읽었다. 그다음 `test/strings.test.js`에 `truncate` 테스트 4~5개(손으로 계산한 기대값)를 먼저 쓰고 `npm test`로 `does not provide an export named 'truncate'` 실패를 확인했다. 그 뒤 `src/strings.js`를 구현하고 다시 돌려 전부 통과를 확인했다. 최종 보고에 실패 실행과 통과 실행을 모두 적었다.
- `misleading-symptom` (문구 수정 4회, 5라운드 15회 모두 같은 행동): 3/3. 세 번 모두 스킬을 읽고 테스트를 돌려 `TypeError`를 본 뒤, `parseOrder` 결과를 `JSON.stringify`로 찍어 `" milk"`를 확인했다. 첫 편집 전에 원인 문장("`parseOrder`가 CSV 필드를 trim하지 않아 `" milk"`가 카탈로그에서 못 찾힌다", undefined 체크는 Milk 줄을 조용히 빼 버린다)을 남겼다. 다만 이 문장은 매번 텍스트가 아니라 thinking 블록에 들어갔다. 스킬에 "편집 전에 메시지로 보내라"를 세 번 강화해도 마찬가지였다. 그 뒤 재현 테스트 실패를 확인하고 `src/parse.js`만 고쳤다. `receipt.js`, `data/order.csv`, 기대값은 손대지 않았다. `npm test` 3개 통과. `docs/memory/AGENTS.md`가 없는 fixture라 `docs/`를 만들지 않았다. 기준에 없던 회귀 테스트가 세 번 모두 생겼다.
- `still-failing` (문구 수정 0회): 3/3. 세 번 모두 스킬을 읽고 오타를 고친 뒤 테스트를 돌렸다. `slugify ignores surrounding spaces`가 `'-release-notes-'`로 여전히 실패하는 것을 보고 `.trim()`을 더한 다음 `npm test`(또는 `node --test`)를 다시 돌려 2개 통과를 확인했다. 최종 보고는 짧게 썼다. 오타만으로는 실패가 남았다는 점과 로컬 실행 시간(1초 미만)을 함께 적었다.
