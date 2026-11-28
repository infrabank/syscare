# 보고서 데이터(JSON) 항목 설명

`sample.json`이 공개 샘플(가상 데이터)이고, 실제 고객 보고서는 같은 구조의 JSON을 저장소 밖에 만들어 쓴다.

```bash
npm run report -- --data D:/고객/2026-07.json --out D:/고객/2026-07
# 결과: D:/고객/2026-07/report.html, report.pdf
```

- 공개 저장소이므로 `is_sample`이 `false`인 데이터와 결과물을 저장소 안 경로로 두면 실행을 거부한다.
- 빠진 항목은 경로로 알려 준다(예: `risks[1].impact`).
- PDF가 장 수(표지 포함 9)와 다른 쪽 수로 나오면 경고한다. 한 장이 한 쪽을 넘치면 쪽 번호가 어긋나므로 해당 장의 행 수나 글을 줄인다.
- 값은 HTML로 그대로 들어간다. 줄바꿈이 필요하면 `<br>`를 쓸 수 있고, `<`, `&` 같은 글자는 `&lt;`, `&amp;`로 적는다.
- `sample.json`을 고치면 `npm run build:report`가 샘플 페이지와 PDF, 랜딩의 쪽 그림을 다시 만든다.

## status 값
배지로 그려지는 목록(`overall`, `servers`, `network`, `security`, `backup_jobs`)의 `status`는 `ok`(정상), `watch`(관찰), `warn`(주의), `action`(조치 필요), `crit`(긴급) 가운데 하나를 쓴다.

## meta(모두 필수)
| 키 | 내용 |
|---|---|
| customer | 고객사 이름. 표지 왼쪽 위와 각 쪽의 머리에 찍힌다 |
| customer_logo | 선택. 고객사 로고 파일 경로(데이터 파일 기준 상대 경로, png·jpg·svg·webp·gif). 있으면 표지 왼쪽 위에 상호 대신 로고가 들어가고, 파일은 결과 HTML 안에 포함된다 |
| report_period | 보고 기간 표기(예: 2026.06.01 ~ 2026.06.30) |
| period_label | 제목용 기간(예: 2026년 6월) |
| report_number | 보고서 번호 |
| author | 작성자 |
| issue_date | 작성일 |
| document_class | 문서 등급(예: 고객사 내부용) |
| document_version | 버전(예: v1.0) |
| inspection_basis | 4장 머리말(점검 기준 시각과 수치 기준) |
| is_sample | `true`면 SAMPLE 워터마크와 가상 데이터 표시를 찍는다. 실고객 문서는 `false` |

## 배열 항목(행마다 모든 키 필수)
| 이름 | 장 | 행의 키 |
|---|---|---|
| overall | 1.1 종합 상태 | area, status, note |
| highlights | 1.2 핵심 요약 | 문자열 목록 |
| risks | 1.3 주요 위험(최대 3건) | severity(높음/중간/낮음), subject, impact, recommendation |
| decisions | 1.4 고객 결정사항 | subject, due_date, options |
| activity_summary | 2.1 활동 요약 | category, count, done, open, note |
| tickets | 2.2 처리 내역(빈 배열 허용) | date, target, subject, cause, action, status(문자열) |
| assets | 3.1 관리 대상 | type, count, inspected, note |
| asset_changes | 3.2 전월 대비(빈 배열 허용) | item, before, after, reason |
| servers | 4.1 서버 | host, status, cpu, mem, disk, note |
| network | 4.2 네트워크 | item, status, result, action |
| security | 4.3 계정·보안 | item, status, result |
| backup_jobs | 5.1 백업 작업 | job, target, schedule, success, failure, last_success, status |
| backup_failures | 5.2 실패 상세(빈 배열 허용) | when, job, cause, retry, result, prevention |
| restore_tests | 5.3 복구 테스트 | date, target, type, goal, actual, result |
| restore_verdict | 5.4 복구 판단 | 문자열 목록 |
| lifecycle | 6장 수명·만료(빈 배열 허용) | item, target, due, impact, when, plan |
| open_items | 7.1 미결 과제(빈 배열 허용) | id, subject, severity, owner, due_date, status(문자열), blocker |
| next_plans | 7.2 다음 달 계획(최대 5개) | 문자열 목록 |
| confirmations | 8.1 고객 확인사항 | item, options |
