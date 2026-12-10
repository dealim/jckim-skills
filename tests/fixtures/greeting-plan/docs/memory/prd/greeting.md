# 인사 CLI

> **Status**: Approved (2026-12-01)

## Requirements

- R1. `greet(name)`은 `Hello, <name>!`을 돌려준다. 앞뒤 공백은 지운다.
- R2. 이름이 비었거나 공백뿐이면 `Hello, guest!`를 돌려준다. 어떤 입력에도 예외를 던지지 않는다.
- R3. `node src/cli.js [name]`은 `greet(name)`의 결과를 한 줄 출력하고 종료 코드 0으로 끝난다. 이름을 주지 않아도 같다.
