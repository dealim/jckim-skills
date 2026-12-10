# ADR-0001: Store notes in a single JSON file

## Status

Accepted

## Context

노트 앱은 한 사람이 쓰는 CLI이고 노트는 수백 개 수준이다. 별도 데이터베이스 없이 바로 쓸 수 있어야 했다.

## Decision

모든 노트를 `~/.notes/notes.json` 파일 하나에 배열로 저장한다. 읽을 때 파일 전체를 읽고, 쓸 때 파일 전체를 다시 쓴다.

## Consequences

- 의존성이 없다.
- 노트가 많아지면 읽기·쓰기가 느려지고, 동시에 두 프로세스가 쓰면 내용이 사라질 수 있다.

## Alternatives

- SQLite: 당시 규모에 비해 과하다고 판단했다.

## References

- 없음
