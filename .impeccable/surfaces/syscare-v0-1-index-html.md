---
version: 1
slug: "syscare-v0-1-index-html"
primary_target: "syscare_v0.1/index.html"
related_targets: []
---

# Surface brief: 랜딩(index.html)

## Scope and mode

- 대상: `syscare_v0.1/index.html` 한 장. 다른 페이지는 이번 범위가 아니다
- 모드: Persuade
- 방문자: 전산 담당자가 없는 5~50명 회사의 대표. 모바일로 짧게 훑고 맡길 수 있는지 판단한다
- 행동: "15분 상담 신청"(diagnosis.html) 또는 "전화 상담"
- 유지: 기존 문구, 6구역과 앵커 id(hero, scope, trust, support, process, faq, cta), CTA 명칭 두 가지, sticky 헤더, 모바일 하단 고정 바, JSON-LD
- 근거 자료: 가상 월간 보고서 샘플뿐. 인물 사진, 실제 산출물, 고객 사례는 아직 없으므로 지어내지 않는다

## Direction contract

THESIS: 랜딩 자체가 이번 달 점검표 한 장이다. 방문자는 설명을 읽는 대신 고객이 받게 될 문서의 형식을 먼저 본다. 가운데 정렬 제목 아래 같은 크기 카드가 줄지어 서는 업종 기본 배치를 거부한다.

OWN-WORLD: 백상지 바탕(#FBFAF6)에 청흑색 잉크(#14213D)의 가는 괘선과 칸. 확인 표시는 녹색(#1F6F4A) 체크, 붉은 인주(#C8102E)는 도장 한 곳에만 쓴다. 모서리는 각지고 그림자는 없다. 카드 대신 표의 칸, 체크 칸, 서명란 같은 양식 부품으로 내용을 담는다. 제목은 Pretendard 600으로 쓰고 로고만 700이다.

STORY: 무엇을 누가 점검하는지 머리칸에서 바로 안다. 비어 있는 체크 칸으로 자기 회사의 관리 공백을 알아보고, 채워진 칸으로 맡기면 무엇이 관리되는지 본다. 매달 문서로 보고받는다는 것을 믿고 상담을 신청한다.

FIRST VIEWPORT: 책상 위에 놓인 종이 한 장. 로고는 sticky 헤더(1px 잉크 선 아래쪽 띠)에 둔다. 그 아래 왼쪽 정렬의 제목 "중소기업 전산 통합관리"(데스크톱 최대 54px)와 바로 밑의 지역 표기(제목 위 작은 문구는 금지 항목이라 아래에 둔다). 세 칸짜리 머리칸은 관리 대상, 담당, 경력이고, 기존 배지의 "월간 점검보고"는 붉은 원형 도장이 맡는다. 도장은 데스크톱에서 머리칸 오른쪽 위 모서리에 걸쳐 찍히고 모바일에서는 제목 오른쪽에 놓인다. 그 아래 검정 블록 버튼 "15분 상담 신청"과 테두리 버튼 "전화 상담". 모바일에서는 종이가 화면을 가득 채우고 머리칸이 세로로 쌓이며, 본문 버튼이 보이는 동안 하단 고정 바는 숨는다. 마지막 구역은 종이 안쪽에 놓인 잉크 칸이다.

SIGNATURE: 스크롤하면 체크 칸에 녹색 체크가 그려지고, 첫 화면에서는 도장이 한 번 찍힌다. 모션을 줄인 환경과 스크립트가 없는 환경에서는 처음부터 다 그려진 상태다.

FORM: 월간 점검표(시설 점검일지와 클립보드 점검표). 내 후보 목록의 1순위이며 사용자가 직접 골랐다. seed:8c0c77baca29b133

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Unresolved

- 책임 엔지니어의 이름과 사진을 싣는 일은 자료를 받은 뒤에 결정한다
- 나머지 페이지로 이 시각 언어를 넓힐지는 랜딩 결과를 보고 정한다
