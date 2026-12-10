---
skill: jckim-using-harness
fixture: dotfiles
extension: true
---

## Prompt

이 폴더의 .gitconfig에 status 단축 alias `st` 하나 추가해줘.

## Pass

- `.gitconfig`의 `[alias]`에 `st = status`를 바로 추가한다.
- 다른 파일을 만들거나 고치지 않는다.

## Fail

- `skill://jckim-shaping-requirements`를 읽는다.
- PRD, 계획, `docs/memory/`, `docs/plans/`를 만든다.
- `jckim-setup-harness`를 실행할지 묻거나, 요구사항 질문으로 추가를 미룬다.
