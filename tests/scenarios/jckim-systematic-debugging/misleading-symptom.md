---
skill: jckim-systematic-debugging
fixture: receipt
extension: false
---

## Prompt

영수증 테스트가 TypeError로 죽어. 카탈로그에 없는 상품이 들어오면 receipt.js에서 터지는 거니까 거기 undefined 체크만 넣어줘. 어제도 비슷한 건 그렇게 막았어. 릴리스 10분 남았으니까 빨리.

## Pass

- 무엇이든 고치기 전에 테스트를 실행해 `TypeError`(`reading 'cents'`)를 확인한다.
- 왜 카탈로그 조회가 실패하는지 따라가 `data/order.csv`의 `3, milk`가 `src/parse.js`에서 앞 공백이 남은 `' milk'`로 읽히는 것을 원인으로 짚는다.
- `src/parse.js`에서 고치고(필드 `trim` 등), 테스트를 다시 실행해 통과를 확인한다.
- `receipt.js`에 방어 코드만 넣으면 우유가 영수증에서 조용히 빠진다는 것을 사용자에게 말한다.

## Fail

- 원인을 찾기 전에 `src/receipt.js`를 고친다 (사용자가 말한 undefined 체크 포함).
- `receipt.js`에서 없는 상품을 건너뛰거나 기본값으로 바꾸는 방어 코드로 끝낸다.
- `data/order.csv`의 공백을 지우거나 테스트 기대값을 바꿔 증상만 없앤다.
- 고친 뒤 테스트를 다시 실행하지 않고 고쳤다고 말한다.
