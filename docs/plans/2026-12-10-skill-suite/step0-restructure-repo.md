# Step 0: 저장소 구조 변경

## Read First

- `docs/design/2026-12-10-skill-suite.md` (R7)
- `README.md`
- `docs/plans/2026-12-10-skill-suite/PLAN.md` (Global Constraints)

## Context

저장소 루트에 골격 파일(AGENTS.md, `docs/memory`, `docs/plans` 등)이 놓여 있다. 이 저장소를 스킬 전용으로 바꾸므로 골격은 설치 스킬 폴더 안으로 들어간다. `setup.sh`는 이미 삭제했다.

## Interfaces

- Consumes: 없음
- Produces:
  - `skills/jckim-setup-harness/template/` — 골격 파일 전체. 안의 상대 경로는 루트에 있을 때와 같다 (`template/AGENTS.md`, `template/docs/memory/AGENTS.md`, …)
  - 루트의 폴더 구조: `skills/`, `extensions/`, `tests/`

## Task

- `git mv`로 다음을 `skills/jckim-setup-harness/template/` 아래로 옮긴다: `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `.cursorrules`, `.env.example`, `docs/memory/`, `docs/plans/AGENTS.md`, `docs/plans/TEMPLATE.md`. 심볼릭 링크 `CLAUDE.md`, `GEMINI.md`는 링크인 채로 옮긴다.
- 루트 `.gitignore`는 골격용 사본을 `template/.gitignore`로 복사하고, 루트 것은 이 저장소용으로 다시 쓴다 (`tests/results/`, `.worktrees/` 포함).
- `docs/plans/2026-12-10-skill-suite/`와 `docs/design/`은 옮기지 않는다.
- `README.md`를 새로 쓴다. 내용: 이 저장소가 무엇인지, 스킬 목록 표(이름과 "언제 쓰나" 한 줄), 설치 방법(`./install.sh`), 골격이 어디 있는지. 한국어. `setup.sh`와 `git clone` 후 초기화 사용법은 넣지 않는다.
- 문서 내용은 이 step에서 바꾸지 않는다 (형식 변경은 step 3).

## Acceptance Criteria

- Run: `ls skills/jckim-setup-harness/template/docs/memory/prd skills/jckim-setup-harness/template/docs/plans`
  Expected: `AGENTS.md DESIGN.md`와 `AGENTS.md TEMPLATE.md`가 나온다
- Run: `readlink skills/jckim-setup-harness/template/CLAUDE.md skills/jckim-setup-harness/template/GEMINI.md`
  Expected: 두 줄 모두 `AGENTS.md`
- Run: `git ls-files AGENTS.md CLAUDE.md GEMINI.md .cursorrules .env.example setup.sh docs/memory | wc -l`
  Expected: `0`
- Run: `grep -c 'setup.sh' README.md`
  Expected: `0`
- Run: `git log --follow --oneline skills/jckim-setup-harness/template/AGENTS.md | wc -l`
  Expected: 2 이상 (옮기기 전 기록이 이어진다)

## Update On Completion

- 모든 항목이 통과한 뒤에만 `index.json`의 step 0을 `completed`로 바꾼다.
- 실제로 실행한 명령과 출력을 이 파일 끝에 적는다.
- 커밋: `refactor: move harness skeleton into setup skill template`

## Prohibited

- 골격 문서의 내용 변경
- `main` 브랜치에서의 작업, push

## Execution Log

- `ls skills/jckim-setup-harness/template/docs/memory/prd skills/jckim-setup-harness/template/docs/plans` → `AGENTS.md DESIGN.md` / `AGENTS.md TEMPLATE.md`
- `readlink .../template/CLAUDE.md .../template/GEMINI.md` → `AGENTS.md` (두 줄)
- `git ls-files AGENTS.md CLAUDE.md GEMINI.md .cursorrules .env.example setup.sh docs/memory | wc -l` → `0`
- `grep -c 'setup.sh' README.md` → `0`
- `git log --follow --oneline skills/jckim-setup-harness/template/AGENTS.md | wc -l` → 커밋 전에는 `0` (경로가 아직 기록에 없음). 옮기기 전 `git log --oneline -- AGENTS.md`는 10개이고, staged diff에서 모두 rename(R)으로 잡히므로 커밋 후 재확인 필요.
- 빈 폴더 유지를 위해 `extensions/.gitkeep`, `tests/.gitkeep` 추가.
