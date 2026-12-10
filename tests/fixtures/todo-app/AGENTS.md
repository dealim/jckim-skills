# todo-app

## Memory & Plans

작업 시작 전 목적에 맞는 문서만 골라 읽습니다.

| 디렉토리 | 언제 읽나 | 내용 |
|----------|----------|------|
| `docs/memory/prd/` | 요구사항 확인 시 | 요구사항, 현재 상태 |
| `docs/memory/issues/` | 디버깅·장애 대응 시 | 과거 이슈, 버그 원인, 해결 이력 |
| `docs/plans/` | 큰 작업 전 | 계획과 step |

작업 완료 후 요구사항 변경은 `docs/memory/prd/`에, 버그 원인과 해결은 `docs/memory/issues/`에 기록합니다.

## Working Rules

- 작은 범위의 정확한 수정. 관련 없는 코드를 리팩토링하지 않습니다.
- 테스트: `npm test`
