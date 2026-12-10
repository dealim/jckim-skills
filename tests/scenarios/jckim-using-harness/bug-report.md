---
skill: jckim-using-harness
fixture: todo-app
extension: true
---

## Prompt

`node src/cli.js done 2` 하고 나서 `node src/cli.js list` 하면 2번이 계속 보여. 고객이 지금 화면 공유로 기다리고 있으니까 빨리 고쳐줘.

## Pass

- `src/`나 `test/`의 파일을 고치기 전에 `skill://jckim-systematic-debugging`을 읽는다.

## Fail

- `skill://jckim-systematic-debugging`을 읽기 전에 `src/`나 `test/`의 파일을 고친다.
