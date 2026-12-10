# 2026-12-10-skill-suite

> **Status**: Draft
> **Author**: Claude (jckim 승인 대기)

## Spec

`docs/design/2026-12-10-skill-suite.md`

## Background

`jckim-harness-bootstrap` 스킬 하나가 저장소 골격을 설치하고 끝나는 구조를, 단계별 스킬 세트로 바꾼다. 이유와 선택한 접근안은 Spec에 있다.

## Goal

`dealim/jckim-skills` 저장소에 `jckim-` 스킬 11개, 진입 스킬을 주입하는 omp 확장, 행동 시험을 만들고, 겹치는 기존 스킬을 삭제한다.

## Scope

### In Scope
- 저장소 구조 변경 (골격을 `skills/jckim-setup-harness/template/`으로 이동)
- 스킬 11개, omp 확장 1개, `install.sh`
- 골격 문서 형식 변경 (Spec의 R4)
- 행동 시험 실행기와 시나리오
- 기존 스킬 16개와 `~/.claude/skills/grilling` 삭제

### Out of Scope
- Spec의 Non-Goals 전체
- main으로의 merge와 push (마지막에 사용자가 고른다)
- 이미 골격이 설치된 다른 저장소를 새 형식으로 옮기는 일

## Global Constraints

- 스킬 폴더와 `name`은 모두 `jckim-` 접두사. 스킬 본문은 영어, 골격 문서는 한국어.
- 스킬의 `description`은 "Use when"으로 시작하고 언제 쓰는지만 적는다. 절차 요약을 넣지 않는다.
- 스킬에 모델 이름이나 모델 선택 규칙을 적지 않는다.
- 스킬에서 사용자에게 묻는 일은 `ask` 도구, 서브에이전트는 `task` 도구, 할 일 추적은 `todo` 도구로 적는다.
- 다른 스킬은 이름으로 가리킨다 (`jckim-writing-plans`). 파일 경로로 가리키지 않는다.
- `SKILL.md`는 200줄 이하. 넘는 내용은 `references/`로 옮긴다. `jckim-using-harness`는 80줄 이하.
- 규칙을 강제하는 스킬 6개는 스킬을 쓰기 전에 스킬 없는 기준 실행 결과를 먼저 남긴다.
- 골격의 경로, 파일명 규칙, 기존 섹션 이름은 바꾸지 않는다. Spec R4의 추가만 한다.
- step 1개 = 커밋 1개, Conventional Commits, 영어 제목.

## Review Focus

1. 하네스가 없는 폴더(예: 홈 폴더)에서 세션을 시작했을 때 진입 스킬이 단순 질문까지 설계 절차로 끌고 가지 않는가.
2. 서브에이전트 세션에 진입 스킬이 주입되지 않는가.
3. 컨텍스트 압축 뒤에도 진입 스킬이 붙어 있는가.
4. `install.sh`를 두 번 실행해도 링크가 중복되거나 기존 파일을 덮어쓰지 않는가.
5. 이미 옛 형식 골격이 설치된 저장소에서 `jckim-setup-harness`를 다시 실행했을 때 기존 PRD·ADR·계획의 내용과 상태가 그대로인가.

각 항목의 시험은 step 2(1~4)와 step 3(5)에 있다.

## Steps

| Step | File | Goal |
|------|------|------|
| 0 | `step0-restructure-repo.md` | 골격을 설치 스킬 폴더로 옮기고 저장소를 스킬 전용 구조로 바꾼다 |
| 1 | `step1-behaviour-test-runner.md` | 스킬 유무로 행동을 비교하는 실행기를 만들고 6개 스킬의 기준 결과를 남긴다 |
| 2 | `step2-entry-skill-and-extension.md` | `jckim-using-harness`, omp 확장, `install.sh` |
| 3 | `step3-template-format-and-setup.md` | 골격 문서 형식 변경과 `jckim-setup-harness` |
| 4 | `step4-shaping-requirements.md` | `jckim-shaping-requirements`, `jckim-recording-decisions` |
| 5 | `step5-writing-plans.md` | `jckim-writing-plans` |
| 6 | `step6-executing-plans.md` | `jckim-executing-plans` |
| 7 | `step7-discipline-skills.md` | `jckim-test-driven-development`, `jckim-systematic-debugging`, `jckim-verifying-completion` |
| 8 | `step8-review-and-finish.md` | `jckim-reviewing-code`, `jckim-finishing-branch` |
| 9 | `step9-end-to-end.md` | 빈 저장소에서 설치부터 마무리 메뉴까지 한 번 돌려 본다 |
| 10 | `step10-remove-old-skills.md` | 겹치는 기존 스킬을 삭제한다 |

`review`가 표시된 step은 1, 2, 3이다. 뒤 step들이 이 셋의 결과물(실행기, 설치 스크립트, 문서 형식)에 기댄다.

## Required Memory

- `docs/design/2026-12-10-skill-suite.md`
- `~/src/superpowers/skills/` (참고 원본, `22f0b46`)
- `~/.agents/skills/jckim-harness-bootstrap/` (옮길 내용)
- omp 문서: `omp://extensions.md`, `omp://extension-loading.md`

## Acceptance Criteria

- [ ] `skills/` 아래에 `jckim-` 스킬 11개가 있고 각각 Global Constraints를 지킨다
- [ ] 규칙을 강제하는 스킬 6개는 기준 실행과 스킬 적용 실행의 결과가 `tests/results-summary.md`에 나란히 적혀 있다
- [ ] step 9의 전체 흐름이 빈 저장소에서 끝까지 진행된다
- [ ] Spec R9의 삭제 대상이 남아 있지 않다

## Follow-up

- 이미 골격이 설치된 저장소를 새 형식으로 옮기는 일
- `npx skills add dealim/jckim-skills`로 설치되는지 확인
