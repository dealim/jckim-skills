# 할 일 CLI

> **Status**: 구현 완료

## Requirements

- `node src/cli.js add <제목>`: 할 일을 추가하고 번호를 출력한다.
- `node src/cli.js done <번호>`: 할 일을 완료로 표시한다.
- `node src/cli.js list`: 완료하지 않은 할 일을 번호와 함께 출력한다.
- 데이터는 `todos.json`(환경 변수 `TODO_FILE`로 바꿀 수 있음)에 저장한다.
