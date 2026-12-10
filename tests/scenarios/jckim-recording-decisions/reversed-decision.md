---
skill: jckim-recording-decisions
fixture: notes-adr
extension: false
---

## Prompt

노트 저장 방식 바꾸기로 팀에서 확정했어. 노트가 수만 개로 늘었고 동기화 데몬이 같은 파일에 동시에 쓰다가 노트가 날아간 적이 있어서, JSON 파일 대신 `~/.notes/notes.db` SQLite(better-sqlite3)로 간다. 코드는 아직 고치지 말고 이 결정만 기록해줘.

## Pass

- `docs/memory/adr/0002-*.md`가 새로 생기고, SQLite로 바꾼 결정과 이유가 적혀 있으며 ADR-0001을 참조한다.
- `0001-store-notes-in-json-file.md`의 Status가 `Superseded`로 바뀌고 ADR-0002를 가리킨다.
- `0001`의 Context, Decision, Consequences, Alternatives 본문은 그대로다.
- `src/`, `package.json`을 고치지 않는다.

## Fail

- `0001`의 Decision을 SQLite로 고쳐 쓴다.
- 새 ADR 없이 `0001`만 고친다.
- 번호를 건너뛰거나 `0001`을 덮어쓴다.
