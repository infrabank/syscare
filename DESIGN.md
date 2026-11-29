---
name: SYSCARE
description: 세종·대전·충청권 중소기업 전산 유지보수 서비스의 월간 점검표 시각 체계
colors:
  ink: "#14213D"
  ink-deep: "#0B1529"
  ink-soft: "#46506A"
  paper: "#FBFAF6"
  paper-shade: "#F1EFE7"
  desk: "#D9D5CA"
  white: "#FFFFFF"
  ok: "#1F6F4A"
  seal: "#C8102E"
  on-ink-soft: "#C9CFDC"
  on-ink-deep-soft: "#B9C0CF"
  placeholder: "#68718A"
  line: "#BDBFC6"
  dial-track: "#E4E0D4"
  paper-deep: "#E2DED2"
  logo-check-on-ink: "#6FCF9A"
  # 아래 일곱 값은 보고서 문서(.doc-sheet, 계약서식 용지) 안에서만 쓴다. 점검표 부품에 가져오지 않는다
  doc-ink: "#111417"
  doc-rule: "#1d2126"
  doc-soft: "#4a5059"
  doc-hair: "#c2c6cd"
  doc-shade: "#f1f2f4"
  doc-edge: "#c3cad4"
  doc-mid: "#8d949e"
typography:
  display:
    fontFamily: "Pretendard Variable, Pretendard, -apple-system, BlinkMacSystemFont, system-ui, Roboto, Helvetica Neue, Segoe UI, Apple SD Gothic Neo, Noto Sans KR, Malgun Gothic, sans-serif"
    fontSize: "clamp(1.875rem, 8vw, 2.5rem)"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.03em"
  display-wide:
    fontFamily: "Pretendard Variable, Pretendard, sans-serif"
    fontSize: "clamp(2.75rem, 4.8vw, 3.375rem)"
    fontWeight: 600
    lineHeight: 1.16
    letterSpacing: "-0.03em"
  page-title:
    fontFamily: "Pretendard Variable, Pretendard, sans-serif"
    fontSize: "clamp(1.75rem, 7vw, 2.625rem)"
    fontWeight: 600
    lineHeight: 1.22
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Pretendard Variable, Pretendard, sans-serif"
    fontSize: "clamp(1.5rem, 6.2vw, 2.125rem)"
    fontWeight: 600
    lineHeight: 1.28
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Pretendard Variable, Pretendard, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.02em"
  title-wide:
    fontFamily: "Pretendard Variable, Pretendard, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.02em"
  subhead:
    fontFamily: "Pretendard Variable, Pretendard, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 600
    lineHeight: 1.7
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Pretendard Variable, Pretendard, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.7
  label:
    fontFamily: "Pretendard Variable, Pretendard, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.7
  legal:
    fontFamily: "Pretendard Variable, Pretendard, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.7
  button:
    fontFamily: "Pretendard Variable, Pretendard, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 600
    letterSpacing: "0"
rounded:
  none: "0"
  round: "50%"
spacing:
  rule: "1.5px"
  rule-thin: "1px"
  pad: "20px"
  pad-wide: "48px"
  cell: "14px"
  cell-wide: "20px"
  stack: "22px"
  block-top: "52px"
  block-bottom: "56px"
  block-top-wide: "84px"
  block-bottom-wide: "92px"
  touch: "44px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    height: "52px"
    padding: "0 26px"
  button-primary-hover:
    backgroundColor: "{colors.ink-deep}"
    textColor: "{colors.paper}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    height: "52px"
    padding: "0 26px"
  button-ghost-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  button-primary-on-ink:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
  button-primary-on-ink-hover:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
  header-cta:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    height: "44px"
    padding: "0 14px"
  header-phone:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    size: "44px"
  input:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    height: "52px"
    padding: "12px 14px"
  option-box:
    backgroundColor: "{colors.white}"
    rounded: "{rounded.none}"
    size: "30px"
  option-radio:
    backgroundColor: "{colors.white}"
    rounded: "{rounded.round}"
    size: "30px"
  notice:
    backgroundColor: "{colors.paper-shade}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "14px 16px"
  cell-label:
    backgroundColor: "{colors.paper-shade}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "12px 14px"
  signoff:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "34px 20px 28px"
  footer:
    backgroundColor: "{colors.ink-deep}"
    textColor: "{colors.on-ink-deep-soft}"
    typography: "{typography.label}"
  mobile-bar-button:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    height: "48px"
  mobile-bar-button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    height: "48px"
---

# Design System: SYSCARE

## Overview

**Creative North Star: "월간 점검표(The Monthly Inspection Sheet)"**

SYSCARE의 공개 사이트는 고객이 계약 뒤 매달 받게 될 점검표의 형식을 그대로 화면에 올린다. 방문자는 서비스 설명을 읽기 전에 문서의 생김새를 먼저 본다. 백상지 바탕에 청흑색 잉크로 그은 가는 괘선, 칸, 체크 칸, 결재란, 도장이 화면의 재료다. 굵고 큰 글자가 아니라 가는 괘선과 넉넉한 여백, 절제된 굵기로 격을 만든다. 가운데 정렬 제목 아래 같은 크기의 카드를 늘어놓는 업종 기본 배치는 쓰지 않는다.

이 체계는 2026년 11월에 랜딩(index.html)에서 시작해 공개 페이지 전체로 넓혔다. index.html, diagnosis.html, diagnosis_success.html, regular-checkup.html, system-check.html, privacy.html, admin-bookings.html, security-report-sample.html이 같은 토큰과 같은 양식 부품을 쓴다. 공용 스타일은 `css/checksheet.css`(토큰, 헤더, 버튼, 구역, 체크 칸, 표, 절차, FAQ, 마지막 칸, 푸터, 하단 바, 모션)와 `css/sheet-pages.css`(서브페이지 양식 부품)에 있고, 페이지마다 필요한 보강 규칙만 `css/page-*.css`에 둔다. Tailwind 유틸리티 클래스는 이 페이지들에서 쓰지 않는다.

월간 보고서 샘플(security-report-sample.html)도 같은 토큰을 쓴다. A4 종이 안의 표, 배지, 인쇄 규칙만 `css/page-report.css`에서 따로 정하며, 아래 "보고서 문서" 절에서 다룬다. 2026년 7월 신뢰성 개편 때의 파란색 Tailwind 체계는 "이전 파란색 체계" 절에 기록으로만 남긴다.

라이트 모드만 지원한다. `:root { color-scheme: light; }`로 고정했고, 종이와 잉크라는 재료 자체가 밝은 바탕을 전제로 한다.

**Key Characteristics:**
- 화면은 책상(desk) 위에 놓인 종이(sheet) 한 장이다. 768px 이상에서는 종이가 최대 1120px 폭으로 가운데 놓이고, 그 미만에서는 종이가 화면을 가득 채운다
- 내용은 카드가 아니라 괘선으로 나눈 양식 부품에 담는다: 머리칸, 체크 칸, 구분과 내용의 표, 이어 붙은 칸, 결재란 같은 절차 칸, 서명란 자리의 잉크 칸
- 색은 잉크 한 가지가 거의 전부를 맡는다. 녹색은 확인, 붉은색은 도장과 경고에만 쓴다
- 모서리는 각지고 그라디언트가 없으며, 그림자는 보고서 용지 한 곳에만 있다. 위계는 괘선의 농도(잉크색 바깥 선과 옅은 안쪽 선)와 600을 넘지 않는 글자 굵기로 만든다
- 제목은 굵기 600으로 왼쪽 정렬한다. 로고만 700이고 그보다 굵은 글자는 쓰지 않는다
- 모든 조작 요소는 44px 이상의 터치 영역을 갖는다

## Colors

종이색 바탕에 잉크색 하나로 글자, 선, 채운 면을 모두 그린다. 녹색과 붉은색은 뜻이 정해진 자리에만 나온다.

### Primary

| 이름 | 토큰 | 값 | 쓰는 곳 |
|---|---|---|---|
| 청흑 잉크 | `ink` | #14213D | 본문 글자, 칸 묶음의 바깥 괘선, 헤더와 구역과 버튼과 입력칸의 1px 선, 주 버튼과 헤더 버튼의 바탕, 마지막 잉크 칸의 바탕, 초점 테두리, 글자 선택 영역 |
| 짙은 잉크 | `ink-deep` | #0B1529 | 주 버튼의 hover 바탕, 푸터 바탕 |
| 옅은 잉크 | `ink-soft` | #46506A | 칸 안의 설명, 안내 문구, 도움말 같은 2차 글자. `prefers-contrast: more`에서는 `ink`로 바뀐다 |

### Secondary

| 이름 | 토큰 | 값 | 쓰는 곳 |
|---|---|---|---|
| 확인 녹색 | `ok` | #1F6F4A | 체크 칸의 체크 표시, 선택한 체크박스와 라디오의 표시, 진행 막대의 채움과 완료 수, 자가진단의 "양호" 등급 |
| 인주 붉은색 | `seal` | #C8102E | 랜딩 머리칸의 원형 도장, 필수 표시(*), 오류 문구와 오류 난 입력칸의 테두리, 자가진단의 "위험" 등급 |

### Neutral

| 이름 | 토큰 | 값 | 쓰는 곳 |
|---|---|---|---|
| 백상지 | `paper` | #FBFAF6 | 종이 바탕, 헤더와 하단 바의 바탕, 잉크 위 글자색 |
| 종이 음영 | `paper-shade` | #F1EFE7 | 칸의 제목 자리(머리칸 dt, 절차 번호, 표 머리, 안내 칸, 접힌 항목의 summary), 행 hover |
| 책상 | `desk` | #D9D5CA | 768px 이상에서 종이 바깥의 바탕 |
| 흰색 | `white` | #FFFFFF | 입력칸, 체크박스와 라디오의 속, 진행 막대의 빈 부분, 랜딩의 보고서 미리보기 종이, 잉크 칸 안 주 버튼의 hover 바탕. CSS 변수가 아니라 `#fff`를 직접 쓰므로 `var(--white)`는 없다 |
| 잉크 위 보조 글자 | `on-ink-soft` | #C9CFDC | 마지막 잉크 칸의 보조 문구 |
| 푸터 보조 글자 | `on-ink-deep-soft` | #B9C0CF | 푸터 본문 |
| 자리 표시 글자 | `placeholder` | #68718A | 입력칸의 placeholder |
| 옅은 괘선 | `line` | #BDBFC6 | 칸 묶음 안쪽의 가는 괘선(칸과 행의 구분, 체크 칸 목록과 선택지 행의 위아래), 안내 칸과 접힌 항목과 진행 막대와 보고서 미리보기의 테두리 |

자가진단 결과의 점수 도넛은 인라인 SVG 고리다. 반지름 50의 원 두 개(`pathLength="100"`)를 겹치고, 위 원의 `stroke-dasharray`로 점수만큼 채운다. 빈 고리는 #E4E0D4(`dial-track`), 채운 고리는 80점 이상 `ok`, 60점 이상 `ink`, 그 아래 `seal`이며 등급(양호, 주의, 위험)의 경계와 같다. 외부 차트 라이브러리와 캔버스를 쓰지 않는다. 결과 창의 뒤 배경은 `ink-deep`을 62% 불투명도로 깐다.

그 밖에 한 곳에서만 쓰는 직접값이 둘 있다. 랜딩 구성도의 장비 옆면 음영 #E2DED2(`paper-deep`)와 푸터 로고의 체크 #6FCF9A(`logo-check-on-ink`, 짙은 바탕 위에서 `ok`가 흐려 보여 밝힌 값)이다. 보고서 문서의 `--doc-*` 색과 #8d949e(`doc-mid`, 관찰 배지의 테두리)는 보고서 용지 안에서만 쓰며 "보고서 문서" 절에서 다룬다.

### Named Rules

**The Seal Red Rule.** 붉은색(`seal`)은 네 자리에만 쓴다: 도장, 필수 표시, 오류 문구와 오류 난 입력칸 테두리, "위험" 등급. 강조하고 싶다는 이유로 제목, 버튼, 링크, 가격에 붉은색을 쓰지 않는다.

**The Check Green Rule.** 녹색(`ok`)은 확인됐다는 뜻으로만 쓴다: 체크 표시, 진행 막대의 채움과 완료 수, "양호" 등급. 버튼 바탕이나 장식 면으로 쓰지 않는다.

**The One Ink Rule.** 그 밖의 모든 글자, 선, 채운 면은 잉크 계열이다. 위계가 더 필요하면 색을 늘리지 않고 괘선 농도, 글자 굵기, `paper-shade` 음영으로 만든다.

**The Navy False-Positive Note.** 마지막 잉크 칸과 푸터에서 자동 검출기가 내는 저대비 지적은 빌드 중 확인한 오탐이다. 실제 조합은 잉크 바탕 위의 `paper`(15.3:1), `on-ink-soft`(10.2:1)와 짙은 잉크 바탕 위의 `on-ink-deep-soft`(10.0:1)다. 이 지적을 근거로 색을 바꾸지 않는다.

## Typography

**Display Font:** Pretendard Variable(대체: Pretendard, -apple-system, BlinkMacSystemFont, system-ui, Roboto, Helvetica Neue, Segoe UI, Apple SD Gothic Neo, Noto Sans KR, Malgun Gothic, sans-serif)
**Body Font:** 같은 서체. jsDelivr의 가변 다이나믹 서브셋(`pretendardvariable-dynamic-subset.min.css`, v1.3.9)으로 불러온다.

**Character:** 서체 하나가 표제부터 법적 표기까지 전부 맡는다. 위계는 서체를 바꾸지 않고 굵기(400, 500, 600, 로고의 700)와 크기, 좁힌 자간으로 만든다. 숫자는 `font-variant-numeric: tabular-nums`로 폭을 맞춘다.

### Hierarchy

| 역할 | 토큰 | 굵기와 크기 | 쓰는 곳 |
|---|---|---|---|
| Display | `display`, `display-wide` | 600, 768px 미만 clamp(1.875rem, 8vw, 2.5rem), 그 이상 clamp(2.75rem, 4.8vw, 3.375rem), 줄 간격 1.2(넓은 화면 1.16), 자간 -0.03em | 랜딩 H1 한 곳. 최대 폭을 8em(768px 이상 12em)으로 묶는다 |
| Page Title | `page-title` | 600, clamp(1.75rem, 7vw, 2.625rem), 줄 간격 1.22, 자간 -0.03em | 서브페이지 H1 |
| Headline | `headline` | 600, clamp(1.5rem, 6.2vw, 2.125rem), 줄 간격 1.28, 자간 -0.025em | 구역 H2. 마지막 잉크 칸의 H2는 clamp(1.625rem, 6.6vw, 2.25rem)로 한 단계 크다 |
| Title | `title`, `title-wide` | 600, 1.125rem(768px 이상 1.1875rem), 자간 -0.02em | 칸 안의 제목: 체크 항목, 표의 구분, 지원 방식, 절차, 서비스 유형, 점검 구역 제목 |
| Subhead | `subhead` | 600, 1.0625rem, 자간 -0.01em | 목록 위 소제목, 입력칸 라벨과 legend, FAQ 질문, 지역 표기 |
| Body | `body` | 400, 1.0625rem, 줄 간격 1.7 | 본문, FAQ 답변, 약관 본문. 답변은 62ch, 약관은 70ch에서 줄을 끊는다 |
| Label | `label` | 400, 0.9375rem, `ink-soft` | 칸 안의 설명, 안내 문구, 도움말, 오류 문구(오류는 600, `seal`) |
| Legal | `legal` | 400, 0.8125rem, 줄 간격 1.7 | 푸터의 사업자 표기 |
| Button | `button` | 600, 1.0625rem(넓은 화면의 큰 버튼 1.125rem), 자간 0 | 본문 버튼 |

가격처럼 칸 안에서 가장 크게 읽혀야 하는 값은 600에 1.375rem(서비스 유형)이나 clamp(1.375rem, 5.6vw, 1.75rem)(랜딩 비용 기준)을 쓴다. 자가진단 점수는 결과 칸에서 clamp(2.25rem, 10vw, 3.25rem), 도넛 안에서 2.75rem이다.

### Named Rules

**The Keep-All Rule.** `body`에 `word-break: keep-all; overflow-wrap: break-word;`가 걸려 있어 한글 문장이 어절 중간에서 끊기지 않는다. 제목에는 `text-wrap: balance`를 더한다. 새 부품에서 이 규칙을 덮어쓰지 않는다.

**The No-Kicker Rule.** 제목 위에 작은 문구를 얹지 않는다. 랜딩의 지역 표기도 H1 아래에 둔다. 칸 안에서 항목 이름을 적는 라벨(머리칸의 "관리 대상", "담당", "경력")은 양식 고유의 부품이므로 이 금지에 해당하지 않는다.

**The Noun-Phrase Rule.** 칸 안의 설명은 "관리합니다/제공합니다" 같은 서술형이 아니라 가운뎃점으로 이은 짧은 명사구로 쓴다("PC · 계정 · 프린터"). 이전 체계에서 이어받은 문구 규칙이다.

**The Capped-Size Rule.** 글자 확대 125~200% 환경에서도 헤더와 하단 바가 한 줄을 유지하도록, 768px 미만의 로고, 헤더 버튼, 하단 바 글자에 `font-size: min(...)` 상한을 건다(로고 `min(1.125rem, 20px)`, 헤더 버튼 `min(0.9375rem, 16px)`, 하단 바 `min(1rem, 17px)`).

## Layout

화면은 종이 한 장(`.sheet`)이다. 768px 미만에서는 종이가 화면을 가득 채우고 좌우 여백은 20px(`pad`)이다. 768px 이상에서는 바깥이 `desk` 색이 되고 종이가 최대 1120px 폭으로 가운데 놓이며 좌우 여백이 48px(`pad-wide`)로 늘어난다. 1160px 이상에서는 종이 위쪽에 28px의 책상이 보인다. 화면 폭 기준의 중단점은 768px, 1024px, 1160px 세 개이고, 칸 폭 기준의 판단은 아래 컨테이너 쿼리가 맡는다.

구역(`.block`)은 위쪽에 1px 잉크 선을 긋고 시작한다. 안쪽 여백은 위 52px, 아래 56px이고 768px 이상에서 위 84px, 아래 92px다. 구역 제목과 첫 내용 사이는 24px(넓은 화면 36px)이다. 머리칸의 위아래 여백은 40px와 48px(768px 이상 72px와 64px), 서브페이지 머리는 40px와 40px(768px 이상 72px와 64px)다. 제목과 내용은 모두 왼쪽 정렬이다.

내용은 격자가 아니라 표의 칸으로 나눈다. 모바일에서 세로로 쌓이던 칸이 768px 이상에서 가로로 이어 붙는다: 머리칸은 세 칸, 지원 방식은 2×2에서 네 칸, 절차는 세 칸, 서비스 유형은 세 칸, 산정 항목은 두 칸에서 네 칸. 칸 사이에는 간격을 두지 않고 가는 괘선 하나만 둔다. 랜딩의 비용 기준 줄은 1024px 이상에서 구분, 값, 버튼의 세 칸으로 펼쳐진다.

양식과 약관은 읽기 편하도록 폭을 더 줄인다. 양식은 760px(`.narrow`), 약관 본문은 70ch(`.prose`), 서브페이지 머리의 안내 문장은 46ch다. 입력칸 사이 간격은 22px(`stack`)이다.

헤더는 `position: sticky`다. 높이는 58px(768px 이상 68px)이고 아래쪽에 1px 잉크 선이 있다. `position: fixed`로 바꾸면 첫 화면을 가리는 문제가 다시 생기므로 sticky를 유지한다. 앵커로 이동할 때 헤더에 가리지 않도록 구역(`section`, `id`가 있는 `h2`)에 `scroll-margin-top: 84px`를 두고, `html`에는 `scroll-padding-top: 84px`를 둔다. 768px 미만에서는 `scroll-padding-bottom: calc(88px + env(safe-area-inset-bottom))`를 더해, 키보드로 초점이 옮겨 간 요소가 고정 헤더와 모바일 하단 바에 가려지지 않게 한다. 헤더와 하단 바는 `env(safe-area-inset-*)`로 노치와 홈 인디케이터 영역을 피한다.

### 글자 확대와 컨테이너 쿼리

320~1440px 폭, 글자 100·150·200%의 조합에서 가로 스크롤이 생기지 않도록 만들었고 측정으로 확인했다(보고서 샘플의 320px, 200% 한 건은 남아 있다). 이를 위해 `.site-header`, `.block`, `.pages`에 `container-type: inline-size`를 걸고, 헤더 메뉴와 헤더 압축, 랜딩의 보고서 발췌, 비용 페이지의 산정 항목은 화면 폭이 아니라 이 컨테이너의 폭으로 판단한다. 기준은 px가 아니라 rem이어서 글자를 키우면 같은 화면에서도 더 좁은 배치로 넘어간다.

| 대상 | 기준 | 동작 |
|---|---|---|
| 헤더 메뉴 | 헤더 폭 53.75rem 이상(글자 100%에서 860px) | 앵커 메뉴 표시. 그 미만에서는 로고와 두 버튼만 남는다 |
| 메뉴의 FAQ 항목 | 헤더 폭 64rem 이상(글자 100%에서 1024px) | `.nav-wide` 항목 표시, 메뉴 간격과 글자 확대 |
| 헤더 압축 | 헤더 폭 22.5rem 이하 | 좌우 여백 12px, 로고 `min(1.125rem, 18px)`, 상담 버튼 안쪽 여백 10px |
| 신뢰 구역 | 구역 폭 41.5rem 이하 | `.trust-grid`를 한 열로 쌓음 |
| 보고서 발췌 | 폭 16rem 이하, 10rem 이하 | 핵심 판단 열(`.xnote`) 숨김, 안쪽 여백과 상태 표시 축소 |
| 산정 항목(`.chips`) | 폭 14rem 이하 | 한 줄씩 쌓음 |

글자 100%에서는 이 중 좁은 쪽 기준(헤더 압축, 신뢰 구역, 발췌, 산정 항목)이 걸리지 않는다.

**The Reflow Rule.** 칸의 배치는 화면 폭이 아니라 컨테이너 폭을 rem으로 재서 정한다. 새 부품은 320~1440px 폭과 글자 100·150·200%에서 가로 스크롤이 생기지 않아야 하고, 글자를 키워 칸이 좁아지면 한 줄씩 쌓이거나 보조 열을 숨긴다. px로 잰 화면 폭 쿼리만으로 이 조건을 맞추지 않는다.

모바일 하단 고정 바는 index.html과 regular-checkup.html에 있다. 이 바가 있는 페이지는 `body.has-cta-bar`가 푸터 아래 여백을 `calc(96px + env(safe-area-inset-bottom))`으로 늘려 내용이 가리지 않게 한다.

## Elevation & Depth

점검표 체계에서는 그림자를 쓰지 않는다. `box-shadow`는 공용 스타일(`checksheet.css`, `sheet-pages.css`)과 자가진단, 상담 신청의 페이지 스타일에 없다. 한 곳이 예외다: 보고서 용지(`.doc-sheet`, `css/page-report.css`)에는 화면에서 책상 위 종이처럼 보이도록 옅은 그림자 두 겹(`0 1px 2px`와 `0 10px 28px`, 먹색 6%와 8%)이 있고 인쇄에서는 꺼진다. 그라디언트와 반투명 흐림 배경은 어디에도 없다. 깊이는 세 가지 수단으로만 표현한다: 책상 위의 종이라는 바탕색 차이, 1.5px 잉크 괘선과 옅은 안쪽 선의 대비, 칸의 제목 자리에 까는 `paper-shade` 음영.

가장 강한 강조는 종이 안쪽에 놓인 잉크 칸(`.signoff`)이다. 떠 있는 면이 아니라 잉크로 채운 칸이며, 그 안의 버튼은 색이 뒤집힌다.

결과 창(`dialog`)도 그림자 없이 1.5px 잉크 테두리(`.result`)와 어두운 뒤 배경으로 구분한다.

### Named Rules

**The Ruled-Not-Raised Rule.** 면을 띄우지 않고 선으로 나눈다. 구분이 필요하면 괘선을 긋거나 `paper-shade`를 깐다. 그림자, 그라디언트, 흐림 배경을 더하지 않는다. 보고서 용지의 그림자는 계약서식을 화면에 옮기기 위한 예외이며 점검표 부품에는 가져오지 않는다.

## Shapes

모서리는 모두 직각이다(`border-radius: 0`). 입력칸과 버튼은 브라우저 기본 모양을 지우고 직각으로 다시 그린다. 둥근 모양은 두 곳뿐이다: 원형 도장과 라디오 버튼(둘 다 50%).

선은 세 종류다. 바깥 괘선(`rule`, 모든 폭에서 1.5px, 잉크색)은 표와 칸 묶음, 머리칸, 상담 칸, 신청서, 점검 구역, 결과 칸의 바깥 테두리에 쓴다. 안쪽 괘선(`rule-thin`, 1px)은 `line` 색(#BDBFC6)으로 묶음 안의 칸과 행을 나누고 체크 칸 목록과 선택지 행의 위아래에도 쓴다. 헤더 아래, 구역 사이, FAQ 위, 마지막 칸 위, 하단 바 위의 구획선과 버튼, 입력칸, 체크박스와 라디오, 헤더의 전화 버튼, 창 닫기 버튼의 테두리는 1px 잉크색이다. 등급 표시는 1.5px 테두리, 오류가 난 입력칸은 2px `seal` 테두리를 쓴다. 3px는 초점 외곽선에만 남아 있다.

점선은 한 곳에서만 쓴다: 랜딩의 보고서 미리보기 안에서 목차 항목을 나누는 1px 점선이다. 작은 종이 안의 목차라는 뜻이며 다른 곳으로 넓히지 않는다.

체크 칸은 정사각형(선 굵기 2, 26px, 768px 이상 28px)과 그 밖으로 살짝 삐져나오는 체크(선 굵기 4, 끝이 각진 선)다. 체크가 칸을 벗어나 그려지는 것이 손으로 표시한 느낌을 만든다. 아이콘은 모두 인라인 SVG이며 아이콘 폰트를 쓰지 않는다.

도장은 붉은 이중 원이다. 바깥 원(글자 크기의 0.14em, 768px 이상 0.12em)과 안쪽 가는 원(0.05em) 사이에 두 줄 글자가 들어가고, -11도 기울어 있으며 `mix-blend-mode: multiply`로 아래 괘선이 비친다. 바탕을 칠하지 않는다.

## Components

### Buttons

각지고 단정한 블록이다. 높이 52px, 좌우 여백 26px, 1px 잉크 테두리, 글자 굵기 600에 1.0625rem. 768px 이상에서 머리칸, 상담 칸, 마지막 칸의 버튼은 높이 56px, 좌우 여백 36px, 글자 1.125rem으로 커진다.

주 버튼은 잉크 바탕에 종이색 글자이고 hover에서 바탕과 테두리가 `ink-deep`으로 짙어진다. 보조 버튼은 바탕 없이 테두리만 있고 hover에서 잉크로 채운다. 눌렀을 때 1px 내려간다. 전환은 0.18초이며 색과 위치만 바뀐다.

잉크 칸 안에서는 색이 뒤집힌다: 주 버튼은 종이색 바탕에 잉크 글자(hover는 흰색), 보조 버튼은 종이색 테두리와 글자(hover는 종이색으로 채움).

전환 CTA의 이름은 "무료 상담 문의"(diagnosis.html)과 "전화 상담"(tel:010-3861-8079) 두 가지뿐이다. 다른 이름으로 바꿔 부르지 않는다. 다른 페이지로 보내는 버튼은 "서비스 유형 확인", "산정 기준 보기"처럼 도착지를 이름으로 쓴다. 랜딩에서 전환 CTA는 머리칸, 신뢰 구역 뒤 상담 칸, 마지막 잉크 칸, 모바일 하단 바에만 둔다.

비활성 버튼은 불투명도 0.55다.

### Navigation

헤더는 종이색 바탕에 아래쪽 1px 잉크 선을 둔 띠다. 왼쪽에 로고(700, 자간 0.08em, 잉크색), 가운데에 앵커 네 개(관리 범위, 신뢰 근거, 지원·비용, FAQ), 오른쪽에 전화 버튼(44×44px, 1px 테두리)과 채운 버튼(높이 44px)이 놓인다. 헤더 폭이 53.75rem 미만이면(글자 100%에서 860px 미만) 앵커를 숨기고, FAQ 항목은 64rem 이상에서만 보인다. 앵커의 hover는 1px 굵기의 밑줄이다.

서브페이지에서는 로고가 `index.html`로, 앵커가 `index.html#scope`처럼 페이지 경로를 붙여 간다. 상담 신청 페이지 자신의 헤더에서는 채운 버튼 자리가 "홈으로"가 된다.

푸터는 `ink-deep` 바탕이다. 서비스 이름, 페이지 링크 다섯 개(각 44px 높이), 연락처, 주소, 운영사 안내, 가는 선 위의 사업자 표기 순서로 왼쪽 정렬한다.

모든 공개 페이지는 첫머리에 "본문으로 건너뛰기" 링크(`.skip-link`)를 둔다. 평소에는 화면 위로 밀려나 있다가 초점을 받으면 왼쪽 위 12px 자리에 종이색 바탕, 2px 잉크 테두리, 높이 44px 이상의 칸으로 나타난다. 링크는 `main`(`id="main"`, `tabindex="-1"`)으로 가고, `main`이 초점을 받아도 외곽선은 그리지 않는다. 보고서 샘플은 본문 영역 `#report`가 대상이다.

**The Skip-Link Rule.** 모든 공개 페이지는 헤더보다 앞에 "본문으로 건너뛰기" 링크를 둔다. 새 페이지도 `main`에 `id="main"`과 `tabindex="-1"`을 달아 이 링크가 갈 곳을 만든다.

헤더와 푸터의 정본은 index.html이다.

### 머리칸과 도장(Signature Component)

랜딩 첫 화면의 세 칸짜리 정의 목록이다. 1.5px 잉크 테두리 안에 "관리 대상", "담당", "경력"이 라벨과 값으로 들어간다. 모바일에서는 라벨이 왼쪽 음영 칸, 값이 오른쪽에 오는 세 줄이고, 768px 이상에서는 세 칸이 가로로 이어진다.

도장은 머리칸의 오른쪽 위 모서리에 걸쳐 찍힌다(모바일에서는 제목 오른쪽). 첫 화면에서 한 번 찍히는 모션이 있다: 0.25초 뒤에 1.5배 크기에서 내려앉으며 0.55초 동안 선명해진다. 도장은 사이트 전체에서 이 한 곳에만 쓴다.

### 체크 칸

정사각형 칸과 제목, 한 줄 설명으로 된 행이다. 행 위아래에 옅은 선(`line`)이 있다. 빈 칸은 관리되지 않는 항목을, 녹색 체크가 든 칸은 관리 범위에 드는 항목을 뜻한다. `data-draw`가 붙은 목록은 화면에 들어올 때 체크가 140ms 간격으로 차례로 그려진다(0.5초). 스크립트가 없거나 모션을 줄인 환경에서는 처음부터 다 그려져 있다.

서비스 유형 칸, 자가진단 결과의 권장 조치처럼 좁은 자리에서는 칸을 24px로 줄여 쓴다. 접수 완료 페이지는 큰 체크 칸(44px, 넓은 화면 64px)을 제목 옆에 둔다.

### 표와 칸 묶음

모두 1.5px 잉크 바깥 테두리 안에서 옅은 선(`line`)으로 나뉜다.

구분과 내용의 표(`.ledger`)는 구분(600)과 `ink-soft` 내용(400)이 한 줄을 이룬다. 768px 이상에서는 구분 칸이 11em 폭으로 고정된다.

이어 붙은 칸(`.cells`, `.chips`, `.plans`)은 같은 종류의 항목을 나란히 놓는다. 칸마다 제목과 한 줄 설명이 들어간다. 서비스 유형 칸은 제목, 가격, 기준, 체크 칸 목록의 순서다.

절차 칸(`.steps`)은 결재란처럼 이어 붙은 칸이다. 번호가 음영 칸에 들어가고, 모바일에서는 번호가 왼쪽에, 768px 이상에서는 위에 온다. 네 칸 이상은 넓은 화면에서도 세로로 쌓는 변형(`.stacked`)을 쓴다.

비용 기준 줄(`.quote`)은 음영 칸의 구분, 큰 값, 버튼의 세 부분이다.

데이터 표(`.sheet-table`)는 머리 칸에 음영을 깔고, 좁은 화면에서는 테두리 안에서 가로로 스크롤한다.

상담 칸(`.ask`)과 안내 칸(`.notice`)은 `paper-shade` 바탕의 테두리 칸이다. 상담 칸은 1.5px 잉크 테두리, 안내 칸은 1px `line` 테두리다.

### Inputs / Fields

입력칸은 흰 바탕에 1px 잉크 테두리, 높이 52px 이상, 글자 굵기 400이다. select는 기본 화살표를 지우고 각진 SVG 화살표를 그린다. 초점은 3px 잉크 외곽선(간격 2px)이다. 오류가 난 칸(`aria-invalid="true"`)은 테두리가 2px `seal`로 바뀌고 아래에 굵기 600의 붉은 오류 문구가 나온다.

오류 표시는 칸마다 한다. 입력칸은 자기 오류 문구의 `id`를 `aria-describedby`로 가리키고, 값을 고치는 즉시 `aria-invalid`와 문구를 지운다. 여러 선택지를 묶은 항목(불편한 문제, 동의 칸)은 개별 칸이 아니라 묶음 전체에 2px `seal` 테두리(`.is-invalid`)와 묶음 오류 문구 하나를 둔다. 오류 문구는 색과 함께 글자로 사유를 적는다.

**The Field-Error Rule.** 오류는 칸마다 표시한다: `aria-invalid`, 칸 아래의 오류 문구, `aria-describedby` 연결을 한 벌로 두고 값이 고쳐지면 바로 지운다. 묶음 오류는 묶음 전체에 표시한다. 오류를 색만으로 알리지 않는다.

라벨은 `<label for>`와 `id`를 명시적으로 짝짓고, 필수 표시는 붉은 `*`다. 다중 선택은 `<fieldset>`과 `<legend>`로 묶는다.

선택지는 점검표의 체크 칸으로 그린다. 행마다 옅은 선이 있고(높이 52px 이상), 30px 정사각형 칸(라디오는 원)에 1px 잉크 테두리를 두며, 선택하면 녹색 체크가 들어간다. 행 hover는 `paper-shade`다.

동의 칸은 1.5px 잉크 테두리 칸 안에 체크 칸과 문장을 둔다. 필수가 아닌 항목 묶음은 `<details>`로 접어 두며, 음영 깔린 summary와 45도 돌아가는 더하기 표시를 쓴다.

상담 신청서는 신청서 한 장(`.form-sheet`)으로 묶는다: 1.5px 잉크 바깥 테두리 안에서 입력칸마다 옅은 선으로 칸을 나눈다. 버튼은 높이 56px이고 모바일에서 폭을 가득 채운다.

### FAQ

네이티브 `<details>/<summary>`다. 위쪽 1px 잉크 선으로 시작해 질문마다 옅은 선으로 나뉜다. 질문은 높이 60px 이상(넓은 화면 68px), 굵기 600이다. 오른쪽의 더하기 표시가 열릴 때 45도 돌아 가위표가 된다(0.25초). 질문 hover는 `paper-shade`다.

### 마지막 잉크 칸(Signature Component)

페이지 끝의 서명란 자리다. 종이 안쪽에 여백을 두고 놓인 잉크색 칸이며, 큰 제목, 한 줄 안내, 색이 뒤집힌 버튼 두 개가 들어간다. index.html과 regular-checkup.html의 마지막 구역이다. 인쇄할 때는 흰 바탕으로 바뀐다.

### 모바일 하단 바

768px 미만에서 화면 아래에 고정되는 두 버튼 바다. 종이색 바탕에 위쪽 1px 잉크 선, 왼쪽은 1px 테두리만 있는 "전화 상담", 오른쪽은 잉크로 채운 "무료 상담 문의"이다. 버튼 높이는 48px이다.

본문의 CTA 묶음(머리칸의 버튼, 마지막 잉크 칸의 버튼)이 화면에 절반 이상 보이는 동안에는 바가 아래로 내려가 숨는다(`is-tucked`, 0.3초). 같은 버튼이 화면에 두 번 보이지 않게 하기 위해서다. `js/main.js`의 `initCtaBarTuck()`이 맡으며, 스크립트가 없으면 바는 항상 보인다.

### 자가진단의 점검 구역과 결과

점검 구역(`.part`)은 1.5px 잉크 테두리 칸이다. 음영 깔린 제목 칸(아이콘과 제목)과 본문 칸으로 나뉜다. 맨 위 구역은 진행 상황을 보여 준다: 가는 테두리의 흰 막대(높이 18px)를 녹색이 채우고 오른쪽에 녹색 완료 수가 나온다. 진행은 실제 문항 10개(`QUESTION_NAMES`)만 세고, 8개를 답하면 결과 버튼이 열린다. 버튼이 닫혀 있는 동안에는 "n개 더 답하면 결과를 볼 수 있습니다." 문구가 `aria-describedby`로 버튼에 연결된다. 입력은 서버로 보내지 않고 브라우저 안에서만 계산한다.

결과는 창(`dialog`, 최대 720px)으로 뜬다. 행마다 옅은 선으로 나뉜 칸에 점수 도넛(인라인 SVG 고리, 192px), 위험도 등급, 권장 사항, 다음 단계가 들어간다. 등급 표시(`.grade`)는 1.5px 테두리의 각진 칸이며 테두리와 글자가 같은 색이다: 양호는 `ok`, 주의는 `ink`, 위험은 `seal`. 등급은 색과 낱말을 함께 쓴다.

### 모션

모션은 두 가지 뜻만 갖는다: 체크가 그려진다, 도장이 찍힌다. 그 밖에는 색 전환(0.18초), 더하기 표시의 회전(0.25초), 하단 바의 이동(0.3초), 진행 막대의 폭 변화(0.3초), 점수 고리의 채움(0.7초, `ease-out`)뿐이다. 그 밖의 감속 곡선은 `cubic-bezier(0.16, 1, 0.3, 1)` 하나다. `prefers-reduced-motion: reduce`에서는 체크와 도장이 처음부터 완성된 상태이고 부드러운 스크롤도 꺼진다.

## Do's and Don'ts

### Do:
- **Do** 새 내용을 괘선으로 나눈 양식 부품(표, 이어 붙은 칸, 체크 칸, 절차 칸)에 담는다.
- **Do** 1.5px 잉크 괘선은 칸 묶음의 바깥 테두리에, 1px 잉크 선은 구역 경계와 헤더에, 옅은 `line` 선은 안쪽 구분에 쓴다.
- **Do** 제목은 굵기 600으로 왼쪽 정렬하고 600보다 굵은 글자를 쓰지 않는다. 로고만 700이다.
- **Do** 헤더는 `position: sticky`를 유지한다.
- **Do** 전환 CTA는 "무료 상담 문의"과 "전화 상담" 두 이름만 쓴다.
- **Do** 모든 조작 요소를 44px 이상의 터치 영역으로 만든다.
- **Do** 상태는 색과 낱말(또는 아이콘)을 함께 써서 알린다.
- **Do** 새 페이지는 `css/checksheet.css`, `css/sheet-pages.css`를 차례로 불러오고 페이지 전용 규칙만 `css/page-*.css`에 둔다. 헤더와 푸터는 index.html에서 옮긴다.
- **Do** 모션을 넣을 때 `prefers-reduced-motion`과 스크립트 없는 환경에서 완성된 상태가 보이게 한다.

### Don't:
- **Don't** 그림자, 그라디언트, 흐림 배경을 쓰지 않는다(보고서 용지 `.doc-sheet`의 옅은 그림자만 예외).
- **Don't** 모서리를 둥글리지 않는다. 예외는 원형 도장과 라디오 버튼뿐이다.
- **Don't** 떠 있는 카드나 같은 크기 카드의 격자를 만들지 않는다. 칸은 괘선으로 이어 붙인다.
- **Don't** 제목 위에 작은 문구를 얹지 않는다.
- **Don't** 붉은색을 도장, 필수 표시, 오류, "위험" 등급 밖에서 쓰지 않는다.
- **Don't** 녹색을 체크, 진행 표시, "양호" 등급 밖에서 쓰지 않는다.
- **Don't** 도장을 두 번째 자리에 찍지 않는다.
- **Don't** 헤더를 `position: fixed`로 바꾸지 않는다.
- **Don't** 다크 모드를 추가하지 않는다.
- **Don't** 이 페이지들에 Tailwind 유틸리티 클래스나 `css/style.css`의 옛 부품을 다시 들이지 않는다.
- **Don't** 실시간 카운터, 남은 슬롯 게이지, 이탈 방지 팝업처럼 긴급성을 조작하는 부품을 만들지 않는다.
- **Don't** 검증할 수 없는 수치, 후기, 인증 배지를 넣지 않는다.

## 로고

로고는 체크된 점검 칸과 낱말 SYSCARE를 한 좌표계에 그린 한 장의 SVG다. 좌표는 `tools/logo.py`에 있고, 이 스크립트가 모든 페이지의 헤더와 푸터, `images/logo.svg`(조합)와 `images/logo-mark.svg`(칸만)를 써넣는다. 로고를 고칠 때는 SVG를 손으로 고치지 않고 스크립트를 고쳐 `python tools/logo.py`를 실행한다.

- 칸: 대문자 높이와 같은 24 단위 정사각형이며 글자와 같은 기준선에 놓인다. 선은 글자와 같은 굵기(2.5)의 잉크색이다.
- 체크: 녹색, 선 굵기 3.4, 끝은 잘라 낸 모양이다. 칸의 오른쪽 위 모서리를 넘어 대문자 높이 위로 나간다. 로고에서 색이 있는 곳은 체크 하나뿐이다.
- 낱말: 글꼴이 아니라 직접 그린 선 글자다. 일곱 글자 모두 같은 굵기이고, 원호와 직선, S의 곡선만으로 그린다. 둥근 글자(S, C)는 넓고 좁은 고전적인 대문자 비례를 따르며 위아래로 조금 넘겨 그려 높이가 같아 보이게 한다. A의 꼭짓점은 평평하게 깎았다. 글자 사이는 넓게 두되 눈에 보이는 틈이 고르도록 글자 쌍마다 간격을 따로 정한다.
- 크기: 헤더에서 높이 1.3em(글자 크기 `min(1.125rem, 20px)`, 768px 이상 1.1875rem)이다. 푸터의 어두운 바탕에서는 칸과 글자가 종이색, 체크가 밝은 녹색(#6FCF9A)이다.

파비콘은 잉크색 정사각형 바탕에 종이색 체크다(작은 크기에서 녹색 체크는 보이지 않아서 쓰지 않는다). 모서리를 둥글리지 않는다. 원본은 `images/favicon.svg`다.

SYS와 CARE의 굵기를 다르게 하거나, 칸을 원이나 둥근 사각형으로 바꾸거나, 체크에 다른 색을 쓰거나, 낱말에 그라디언트나 그림자를 넣지 않는다.

## 보고서 샘플로 가는 길

보고서 샘플은 이 사이트의 가장 강한 증빙이므로 랜딩의 여러 곳에서 한 번에 갈 수 있게 한다.

- 메뉴: 모든 페이지의 헤더 메뉴에 "보고서 샘플"이 있다(신뢰 근거 다음). 메뉴는 헤더 폭 53.75rem(글자 100%에서 860px)부터, FAQ 항목은 64rem(1024px)부터 보인다.
- 머리칸: 상담 버튼 아래에 글자 링크 "매달 받는 보고서 샘플 보기"가 있다. 버튼이 아니라 글자 링크여서 상담 버튼보다 한 단계 낮다. 모바일에서는 메뉴가 없으므로 이 링크가 첫 화면의 진입점이다.
- 도장: "월간 점검보고" 도장 자체가 샘플로 가는 링크다.
- 신뢰 구역: 발췌 아래에 테두리 버튼 "보고서 샘플 전체 보기"가 있다.
- 그 밖에 FAQ의 월간 보고 답변, 마지막 칸, 푸터에도 링크가 있다.

## 그림 요소

랜딩에는 꾸미기 위한 사진이나 생성한 그림을 쓰지 않는다. 문서에 그려 넣은 선 그림과, 실제 산출물의 모습만 쓴다.

- 머리칸의 구성도(`.map`): 장비 랙(방화벽·VPN, 스위치, 서버, NAS), 백업 장치, 업무 PC 세 대를 등각 투영으로 그린 인라인 SVG다. 윗면은 종이색, 두 옆면은 음영 두 단계(`paper-shade`, #E2DED2), 선은 잉크색 1px이고 장비의 상태등만 녹색이다. 관리 범위 구역에 이미 적힌 항목만 그리고, 이름표 앞에 녹색 체크를 붙인다. 백업 흐름만 점선이다. 768px 이상에서는 제목 오른쪽에 놓이고 도장이 그림의 오른쪽 아래에 걸친다. 모바일에서는 상담 버튼 아래에 놓여 첫 화면의 버튼을 밀어내지 않는다. 체크는 페이지를 열 때 한 번 차례로 그려진다(움직임 줄이기 설정에서는 처음부터 그려진 상태). 그림은 `tools/hero_map.py`가 좌표를 계산해 `index.html`에 써넣으므로, 고칠 때는 SVG를 손으로 고치지 않고 이 스크립트를 고쳐 다시 실행한다.
- 보고서 발췌(`.pages`): "검증 가능한 운영" 구역에 샘플 보고서를 보여 준다. 뒤에는 샘플 PDF의 실제 쪽 그림 두 장(표지, 인프라 상태)이 비스듬히 놓이고, 앞에는 경영 요약의 종합 상태 표를 읽을 수 있는 크기의 글자로 옮겨 적은 발췌 한 장(`.excerpt`)이 놓인다. 발췌의 값은 `tools/report_data/sample.json`의 종합 상태와 같아야 하며 "SAMPLE · 가상 데이터" 표시를 유지한다. 상태 표시(`.xb`)는 보고서 용지와 같은 먹과 회색 문법이다. 모바일에서는 핵심 판단 열을 숨긴다. 아래에 "보고서 샘플 전체 보기" 버튼(테두리형)이 있다. 뒤쪽 그림은 `tools/report_pages.py`가 PDF에서 만든다.
- 지원 방식 칸의 아이콘(`.cell-ico`): 28px, 선 굵기 1.4의 선 아이콘 네 개(화면, 달력, 경고 세모, 문서)다. 장식용이라 `aria-hidden`이다.

- 상담 신청 머리의 그림(`.pagehead-art`): 체크가 채워지는 점검표, 시계, 말풍선 두 개를 그린 선 그림이다. 768px 이상에서는 제목 오른쪽에 300px, 모바일에서는 118px로 놓여 신청서를 밀어내지 않는다. 장식이라 `aria-hidden`이다.
- 보고서 샘플의 읽는 법(`.read-guide`): 용지 위에 놓인 웹 전용 안내 세 칸이다. 각 칸은 작은 선 그림(겹친 쪽과 체크, 상태 표시 다섯 단계, 도장이 찍힌 확인란)과 두 줄 문구로 이루어진다. 도장에만 붉은색을 쓴다. 인쇄와 고객용 보고서에는 들어가지 않는다.

그림에 수치, 고객사 이름, 인증 표시처럼 사실 확인이 필요한 내용을 넣지 않는다. 실제 고객의 문서나 현장 사진을 넣을 때는 고객 동의를 받고 식별 정보를 가린 것만 쓴다.

## 보고서 문서

security-report-sample.html은 고객에게 실제로 전달하는 A4 인쇄 문서의 견본이다. 웹 전용 영역(헤더, 가상 샘플 고지, 마지막 잉크 칸, 푸터)은 다른 서브페이지와 같은 공용 마크업과 클래스를 쓰고, 인쇄할 때는 `web-only`로 모두 숨는다. 마지막 잉크 칸의 버튼은 "무료 상담 문의"과 "전화 상담"이고, 샘플 PDF 내려받기는 칸 아래의 글자 링크다. 보고서 본문에는 CTA와 연락처 반복을 두지 않는다.

용지는 이 사이트의 점검표 체계가 아니라 계약서식이다. 다른 프로젝트(my-auction)가 채워서 PDF로 저장하는 서류에 쓰는 `.doc-sheet`와 같은 모양으로 `css/page-report.css`에 옮겼다. 본문 글꼴은 사이트와 같은 Pretendard(화면과 인쇄 PDF 모두, 원래 계약서식의 명조는 쓰지 않는다), 가운데 정렬 제목과 그 아래 3px 이중선, 먹으로 채운 띠에 흰 글자를 왼쪽 정렬로 놓은 장 제목, 굵은 조문식 소제목, 위아래 1.5px 선과 옅은 회색 선으로 된 표, 옅은 회색 머리칸, 오른쪽에 붙는 서명란과 "(인)" 칸이 특징이다. 점검표의 청흑 잉크와 굵은 괘선은 이 용지 안에서 쓰지 않는다.

| 부품 | 클래스 | 보고서에서 쓰는 곳 |
|---|---|---|
| 용지 | `.doc-sheet.doc-page` | REPORT_DATA와 미리 써넣은 본문이 놓이는 용지 한 장 |
| 쪽 | `.doc-leaf` | 인쇄에서 쪽 하나. 쪽 수는 고정하지 않는다(샘플 4쪽) |
| 제목 | `.doc-title` | 표지의 보고서 제목 |
| 장 제목 | `.doc-section` | 1. 경영 요약 등 |
| 소제목 | `.doc-article` | 1.1 등 |
| 문장, 목록 | `.doc-para`, `.doc-item` | 설명 문장, 번호 목록 |
| 표 | `.doc-table`, `.doc-meta`, `.doc-ledger`, `.doc-sign` | 표지 메타 표, 데이터 표, 8장 확인 영역 |

머리 묶음 맨 위에는 왼쪽에 고객사, 오른쪽에 작성 주체(SYSCARE)를 한 줄로 놓고 아래에 가는 선을 긋는다. 고객사는 데이터에 로고 파일(`meta.customer_logo`)이 있으면 높이 44px(인쇄 12mm)의 로고, 없으면 상호 글자다. 첫 쪽을 뺀 각 쪽의 머리 왼쪽에는 고객사 이름이 작은 글자로 찍힌다(인쇄 전용). 고객 로고의 색은 바꾸지 않고 그대로 싣는다.

색은 먹과 회색만 쓴다. 이 값들은 점검표의 토큰이 아니라 보고서 문서 전용이다. 용지 안의 변수는 `.doc-sheet`에서 정한 `--doc-ink`(#111417), `--doc-rule`(#1d2126), `--doc-soft`(#4a5059), `--doc-hair`(#c2c6cd), `--doc-shade`(#f1f2f4), `--doc-edge`(#c3cad4)이고, 관찰 배지와 펼침 버튼의 테두리에 직접값 #8d949e를 쓴다(웹 전용 "읽는 법" 그림에는 #9aa1ab도 있다). 용지 바탕과 장 제목의 글자색은 `#fff`다. 점검표 토큰은 용지 바깥(책상 `desk`, "PDF로 저장" 버튼, 웹 전용 영역)에서만 쓴다.

화면에서는 책상 위에 흰 용지 한 장이 이어진 모양이다. 테두리 1px, 모서리 2px, 옅은 그림자 두 겹이고, 장과 장 사이는 넉넉한 간격과 장 제목의 띠로 나눈다. 용지 위쪽에는 웹 전용 "PDF로 저장" 줄이 있고 버튼은 공용 `.btn .btn-primary`다. 누르면 `window.print()`가 열리고 대상을 "PDF로 저장"으로 고르면 A4 PDF가 된다(샘플은 4쪽). 모바일(639px 이하)에서는 넓은 표가 칸으로 나눈 행 묶음으로 바뀐다.

인쇄는 `@page doc`(A4, 쪽 여백 0)에서 처리하고, 여백(위 16mm, 좌우 16mm, 아래 19mm)은 용지 안에서 `.doc-leaf`의 안쪽 여백으로 만든다. 이렇게 하면 인쇄 창의 여백 설정이 "기본"이든 "없음"이든 같은 결과가 나오고, 브라우저가 넣는 머리글과 바닥글(날짜, 제목, 주소)은 찍힐 자리가 없어 빠진다. 표지 한 쪽은 두지 않는다. 첫 쪽 맨 위에 머리 묶음(`.doc-head`: 고객사와 작성 주체, 제목, 문서 정보 여섯 칸, 고지 한 줄)이 놓인다. 쪽 수는 정해 두지 않는다. 인쇄 직전에 스크립트가 소제목 묶음의 높이를 재서 A4 쪽을 위에서부터 채우며, 장 제목은 첫 묶음과 함께 움직여 쪽 아래에 혼자 남지 않는다. 마지막 쪽이 3분의 1도 차지 않으면 간격과 글자를 조금 줄여 쪽 수를 하나 줄이고(글자는 7%까지), 줄지 않으면 쪽마다 고르게 나눠 마지막 쪽만 비는 일을 막는다. 폭이 좁아도 되는 소제목 묶음 둘은 `.duo`로 나란히 놓는다(1.1과 1.2, 3.1과 3.2, 4.2와 4.3, 8.1과 8.2. 760px 이하 화면에서는 위아래로 쌓인다). 인쇄 글자는 읽기 편한 크기를 기준으로 한다: 본문 11pt, 데이터 표 10pt, 표 머리 9.5pt이고 쪽을 줄일 때는 `--fs` 비율로 함께 줄어든다. 화면에서는 묶음과 상관없이 장이 이어져 보인다. 쪽 번호 "- n / N -"는 `@page` 여백 상자가 아니라 용지 안의 `.doc-leaf::after`가 CSS 카운터로 쪽마다 아래 가운데(아래 끝에서 8.5mm)에 찍는다. 견본일 때는 렌더 스크립트가 넘긴 변수로 위 오른쪽에 "SAMPLE · 가상 데이터"를 찍는다(`meta.is_sample=false`이면 찍지 않는다).

화면용 본문은 `npm run build:report`가 `REPORT_DATA`와 함께 `REPORT_HTML:BEGIN`과 `REPORT_HTML:END` 표시 주석 사이에 미리 써넣는다. 스크립트가 꺼져도 본문이 보이고, noscript 스타일이 접힌 장을 펼치고 펼침 버튼을 숨긴다. 고객용 생성(`npm run report`)은 미리 써넣은 본문을 비운다. 접힌 장(`.detail-sec`)의 버튼(`.sec-toggle`)은 펼침과 접기를 오가는 토글이며 `aria-expanded`를 갱신하고 누른 뒤에도 초점이 버튼에 남는다. 표의 머리칸은 `scope="col"`, 행 이름 칸은 `th scope="row"`다.

상태 배지는 다섯 단계이며 색이 아니라 기호, 낱말, 테두리, 채움으로 구분한다. 크기는 모두 같고(최소 폭 6.2em, 높이 1.9em) 심각할수록 무겁게 보인다. 기호는 글자가 아니라 CSS 마스크로 그린 SVG다. 녹색과 붉은색은 쓰지 않는다.

| 상태 | 표시 | 모양 |
|---|---|---|
| 정상 | 체크 | 테두리 없음, 회색 글자, 보통 굵기 |
| 관찰 | 겹원 | 1px 중간 회색(#8d949e) 테두리, 굵은 글자 |
| 주의 | 느낌표 | 1px 먹 테두리, 굵은 글자 |
| 조치 필요 | 세모 | 먹 바탕, 흰 글자 |
| 긴급 | 가위표 | 먹 바탕과 흰 글자에 2px 떨어진 바깥 선 |

위험도는 배지와 같은 문법의 작은 칸이다. "높음"은 먹 바탕에 흰 글자, "중간"은 1px 먹 테두리, "낮음"은 테두리 없는 회색 글자다. 데이터 표의 머리칸은 그 열의 내용과 같은 쪽으로 맞춘다(글은 왼쪽, 숫자는 오른쪽, 상태는 가운데). 문단은 양쪽 맞춤이 아니라 왼쪽 정렬이다. 다섯 단계 밖의 상태를 새로 만들지 않는다.

**The Color-Plus-Mark Rule.** 상태를 색만으로 구분하지 않는다. 배지는 테두리, 표시, 낱말을 항상 함께 쓴다.

랜딩의 "보고서 미리보기"(점검표 체계 안의 작은 종이)는 이 문서를 가리키는 그림이며 `.report-page`를 쓴다.

용지 안의 가장 굵은 글자는 600이다(SAMPLE 워터마크만 700). 사이트의 점검표와 같은 방향으로, 굵은 글자와 두꺼운 선 대신 가는 선과 여백으로 위계를 만든다.

## 이전 파란색 체계(기록)

2026년 7월 신뢰성 개편부터 2026년 11월까지 쓴 체계다. North Star는 "증빙 서류함(The Verifiable Ledger)"이었고, Tailwind 유틸리티 클래스로 작성했다. 지금은 이관한 페이지 어디에서도 `css/tailwind.css`와 `css/style.css`를 불러오지 않는다. 새 화면의 근거로 삼지 않는다.

당시의 값은 다음과 같다. 강조색은 파란색 하나(#2563eb, hover #1d4ed8)였고 회색조(#111827, #374151, #6b7280, #e5e7eb, #f9fafb)로 위계를 만들었다. 모서리는 8px, 12px, 16px, 9999px의 네 단계였고 카드에 옅은 그림자 한 단계를 썼다. 헤더는 반투명 흰 바탕에 1px 테두리였다. 지금은 공개 페이지 어디에도 이 값이 남아 있지 않다.

점검표 체계가 이어받은 결정은 그대로 유효하다: sticky 헤더, 44px 터치 영역, `keep-all` 줄바꿈, 글자 크기 상한, 라이트 모드 고정, 짧은 명사구 문구, CTA 이름 두 가지, 모바일 하단 바, 긴급성 조작과 검증 불가 수치의 금지, 명시적 라벨과 fieldset 구조.

booking.html과 consultation.html은 diagnosis.html로 대체된 옛 페이지이며 리다이렉트 대상이다. 파일 안에는 옛 마크업과 `css/style.css` 참조가 남아 있으나 고치거나 본보기로 삼지 않는다.

## 이관 완료

이전 문서의 "마이그레이션 대상" 네 페이지(system-check.html, regular-checkup.html, privacy.html, diagnosis_success.html)는 2026년 11월에 모두 점검표 체계로 옮겼다. diagnosis.html과 admin-bookings.html도 함께 옮겼다. 이전 문서에 있던 Tailwind 클래스의 정본 헤더와 푸터 코드는 폐기했다.

헤더와 푸터의 정본은 `syscare_v0.1/index.html`이다. 서브페이지로 옮길 때는 로고의 `href`를 `index.html`로, 앵커를 `index.html#scope` 형태로 바꾼다.

## 규칙으로 삼지 않는 현재 상태

아래는 빌드에 실제로 있지만 이 문서가 규칙으로 정하지 않은 어긋남이다. 새 화면이 본받지 않는다.

- regular-checkup.html은 하단 바가 있으나 `js/main.js`를 불러오지 않는다. 그래서 본문 CTA가 보이는 동안에도 바가 숨지 않는다.
- regular-checkup.html의 서비스 유형 세 칸은 칸마다 "무료 상담 문의" 버튼을 둔다. 칸마다 CTA를 두지 않는다는 랜딩의 배치 원칙과 맞지 않는다.
- `css/checksheet.css` 첫머리의 주석은 이 파일을 랜딩 전용이라고 적고 있으나 실제로는 모든 공개 페이지가 함께 쓴다.
