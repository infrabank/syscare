# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

SYSCARE is a Korean IT system management service landing page focused on prevention rather than recovery ("복구가 아니라, 애초에 막는 게 전산의 일입니다"). Static website built with HTML5, CSS3 and vanilla JavaScript. The public pages use the hand-written check-sheet stylesheets (see Dependencies); the self-check score ring is inline SVG and no external chart library is loaded.

## Current Security State (Authoritative)

- `admin-bookings.html` is intentionally disabled until server-side authentication and authorization protect every data operation. Do not re-add a client-side password or `sessionStorage` authentication gate.
- The public site does not load GA4 or other analytics. Add analytics only with an accurate privacy disclosure and an explicit consent/default-denied design.
- Placeholder Google Search Console verification tags are not shipped. Add only a real verification value.
- Consultation submissions use Formspree. The former unauthenticated `tables/diagnosis_requests` admin flow is disabled and must not be restored without a protected backend.
- Response headers live in `_headers` (nosniff, Referrer-Policy, X-Frame-Options, Content-Security-Policy, short cache lifetimes). The CSP allows the two inline scripts (diagnosis.html, security-report-sample.html) by SHA-256 hash. After editing an inline script run `python tools/build_headers.py` from the repo root (also `npm run build:headers`; `npm run build:report` runs it last); `__tests__/publicSiteQuality.test.js` fails when a hash is stale. After a deploy run `npm run check:live` to open the live site in a real browser and check the headers, console errors, CSP violations and that the inline scripts ran. The jsDelivr font CSS carries no SRI hash on purpose: it is generated dynamically and jsDelivr advises against SRI for it.
- Any later sections describing the old admin dashboard, GA4, GSC placeholder, or RESTful Table API are historical implementation notes, not active architecture.

## Development Commands

No build process required - pure static HTML/CSS/JS.

### Local Development
```bash
# Start local server (choose one)
python -m http.server 8000
npx serve .
# Then open http://localhost:8000
```

### Testing Checklist
- Form submissions: Test that the Formspree submission completes; after a server error or a timeout there is no resend, only a network failure triggers one multipart retry
- Responsive design: Validate at 768px (tablet) and 1024px (desktop) breakpoints
- Admin dashboard: Test all CRUD operations (GET, POST, PATCH, DELETE) against RESTful Table API
- Self-check score ring: Verify the inline SVG ring fills and changes colour at 80 and 60 points (no external chart library)
- Reflow: No horizontal scroll at 320-1440px with text at 100/150/200%; keyboard focus is not hidden behind the sticky header or the mobile bar
- Cross-browser: Chrome, Safari, Firefox, Edge

## Architecture & Key Files

### Conversion Flow (Active Pages)
- **index.html** - Main landing page (H1 "전산 담당자가 필요할 때, SYSCARE")
- **diagnosis.html** - **PRIMARY CONVERSION FUNNEL** - All major CTAs lead here (unified diagnosis form)
- **diagnosis_success.html** - Post-submission success page
- **system-check.html** - Interactive 10-question self-assessment (the result button opens after 8 answers) with risk scoring and an inline SVG score ring; nothing is sent to a server

### Admin & Support Pages
- **admin-bookings.html** - Disabled security notice. A real dashboard requires server-side authentication and per-operation authorization.
- **security-report-sample.html** - Sample security report (PDF-ready) for customer trust building
- **regular-checkup.html** - Service pricing page

### Legacy Pages (DO NOT USE)
- ~~booking.html~~ - Replaced by diagnosis.html
- ~~consultation.html~~ - Replaced by diagnosis.html

### Core Assets
- **css/style.css** - Custom animations, ripple effects, brand-specific component styles
- **js/main.js** - Landing page functionality (`initCtaBarTuck`, `initCheckDraw`, `initCTATracking`)
- **js/system-check.js** - Assessment tool logic with progress tracking and score calculation

## Technical Stack

### Dependencies
- **CSS (2026-11 점검표 개편)** - 공개 페이지는 Tailwind를 쓰지 않는다. `css/checksheet.css`(토큰·헤더·버튼·구역·체크 칸·푸터·하단 바)와 `css/sheet-pages.css`(서브페이지 양식 부품)를 차례로 불러오고, 페이지 전용 규칙은 `css/page-*.css`에 둔다. 시각 규칙의 기준 문서는 저장소 루트의 `DESIGN.md`다. 새 마크업에 Tailwind 유틸리티 클래스를 쓰지 않는다.
- **Tailwind CSS (구 체계)** - `css/tailwind.css`와 `css/style.css`는 리다이렉트 전용 레거시 페이지(booking.html, consultation.html)만 참조한다. `npm run build:css`는 남아 있으나 이관된 페이지에는 영향이 없다. `security-report-sample.html`도 같은 공용 CSS에 `css/page-report.css`를 더해 쓴다.
- **Charts** - None. The self-check score ring is inline SVG drawn by `js/system-check.js` (two circles, `stroke-dasharray`; 80+ points `ok`, 60+ `ink`, below `seal`). The Chart.js script tag was removed in 2026-11.
- **Icons** - Inline hand-written SVG (24 viewBox, line/solid to match source), no icon font. Font Awesome has been removed from every active page.
- **Pretendard Variable** - Korean-optimized variable font, loaded as the dynamic subset (`pretendardvariable-dynamic-subset.min.css`) instead of the static per-weight build

### Backend Integration - Formspree Only

현재 상담 신청(diagnosis.html)은 Formspree 한 곳(`https://formspree.io/f/xldprrkd`)으로만 보낸다. 서버 측 저장소(RESTful Table API)와 관리자 화면은 쓰지 않는다. 아래 "Form Submission Pattern"의 옛 이중 전송 예시는 삭제했고, 과거 기록은 git 이력에서 확인한다.

### Form Submission Pattern
- 전송은 `post()` 한 곳을 거치며 15초(`TIMEOUT_MS = 15000`) 뒤 `AbortController`로 끊는다.
- 첫 전송은 JSON(`Content-Type: application/json`)이다.
- 서버가 준 실패 응답(4xx, 5xx)과 시간 초과 뒤에는 중복 접수를 막으려고 다시 보내지 않고, 신청서 아래의 오류 안내(`#submitError`)를 보인다.
- 응답을 받지 못한 네트워크 오류(연결 실패, 사전 요청 거부)일 때만 `FormData`(multipart)로 한 번 더 보낸다.
- 필수 항목은 회사명, 담당자명, 연락처, 사업장 지역, 불편한 문제이고, 개인정보 동의 칸과 `privacy.html`의 표에 같은 목록이 적혀 있다. 이 목록을 바꾸면 세 곳을 함께 고친다.
- 칸별 오류 문구는 `aria-invalid`, `aria-describedby`로 연결하고 값을 고치면 바로 지운다. 묶음(불편한 문제, 동의)의 오류는 묶음 전체에 표시한다.
- 사업장 지역 선택지에 아산이 있다.
- 자가진단 결과를 신청서에 붙이는 것은 사용자가 체크했을 때뿐이다(`assessment_summary`).

## Business Logic & Data Flow

### Unified CTA Strategy
**CRITICAL**: All major call-to-actions throughout the site lead to `diagnosis.html` - this is the single conversion funnel. Do NOT create new booking/consultation forms. Maintain this consolidated approach when adding features.

### Admin Dashboard Workflow
Diagnosis requests move through 4 stages:
1. **신청접수** (Application Received) - Initial submission
2. **일정조율** (Scheduling) - Coordinating visit time
3. **진단예정** (Diagnosis Scheduled) - Appointment confirmed
4. **진단완료** (Diagnosis Complete) - Visit completed

### Data Schema - diagnosis_requests
```javascript
{
  id: auto-generated,
  company_name: string,
  contact_name: string,
  phone: string,
  email: string,
  company_address: string,
  employees: string (e.g., "10-50명"),
  preferred_timing: string (e.g., "이번 주 내"),
  concerns: array (e.g., ["보안 취약점", "백업 문제"]),
  additional_notes: text,
  status: enum ("신청접수"|"일정조율"|"진단예정"|"진단완료"),
  created_at: timestamp (auto),
  updated_at: timestamp (auto)
}
```

## Code Conventions

### Language Strategy
- **User-facing text**: 100% Korean (buttons, labels, headings, descriptions)
- **Code (variables, functions, classes)**: English
- **HTML attributes/CSS classes**: English
- **Comments**: Korean for business logic explanations, English for technical implementation notes

### JavaScript Architecture
- Vanilla ES6+ JavaScript (no frameworks)
- Progressive enhancement (core functionality works without JS)
- The self-check score ring is inline SVG updated by `createScoreChart(score)` in `js/system-check.js` (no chart library)
- Intersection Observer API for scroll animations and lazy loading
- Counter animations use `requestAnimationFrame` with easeOutCubic easing

### CSS Architecture
- Tailwind CSS utility-first approach (inline classes)
- Custom animations in `css/style.css`:
  - `.fade-in-up` - Scroll-triggered entrance animations
  - Ripple effects for button interactions
  - Smooth hover transforms and shadows
- Mobile-first responsive design
- Consistent breakpoints: `md:` (768px), `lg:` (1024px)

### Main.js Module Pattern
```javascript
// All functions initialized on DOMContentLoaded
document.addEventListener('DOMContentLoaded', function() {
  initNavigation();        // Scrolled nav background
  initScrollAnimations();  // Intersection Observer for cards
  initCTAButtons();        // Ripple effects + GA4 CTA tracking
  initMobileMenu();        // Mobile hamburger menu
  initSmoothScrolling();   // Anchor link scrolling
  initPerformanceOptimizations(); // Lazy loading
});
```

**IMPORTANT — Removed on purpose (2026-07 신뢰성 개편, do NOT re-add):**
- Fake real-time threat counters, countdown timers, "남은 슬롯" gauges, exit-intent popups
- Unverifiable stats (127개 기업, 무사고 일수, 만족도 98.7%, 응답시간 3분 등)
- Fabricated testimonials/company names and unverified institution badges
- 24/7·당일 출동·30분 방문 등 이행을 보장할 수 없는 약속
- "50% 할인" 등 근거 없는 가격 표시

## Key Business Requirements

### Contact Information
- Phone: **010-3861-8079** (평일 09:00~18:00)
- Email: **jhw@mlkit.co.kr**
- Service Area: **세종·대전·충청권** (원격지원 우선, 충청권 방문지원 병행)
- Primary Target: 세종특별자치시, 대전광역시, 천안시, 아산시, 청주시 중소기업

### Core Value Proposition
경력 엔지니어가 직접 운영하는 충청권 중소기업 전산 유지보수 서비스:
- 상담한 엔지니어가 직접 진단·작업·보고서 작성
- PC·서버·네트워크·NAS·백업 통합 점검, 백업 복구검증
- 월간 점검표·장애보고서 등 문서화된 결과물 제공
- 검증 불가능한 수치·후기·인증은 게시하지 않음 (증빙 확보 후에만 추가)

### Score Ring Implementation (formerly Chart.js)
1. **Risk Analysis** (system-check.html) - inline SVG ring (`#scoreDial`, two circles with `pathLength="100"`) showing the self-assessment score; no external library
- index.html의 비용 비교 차트는 근거 없는 수치(300만원 vs 100만원)로 2026-07 개편에서 제거됨

## Design System

### Color Palette
```css
/* Primary Brand Colors */
--blue-primary: #3b82f6;
--blue-dark: #1e3a8a;
--blue-light: #60a5fa;

/* Status Colors */
--success: #22c55e;
--error: #ef4444;
--warning: #8b5cf6;

/* Neutrals */
--gray-dark: #374151;
--gray-medium: #6b7280;
--gray-light: #f3f4f6;
```

### Animation Patterns
- **Scroll animations**: Fade-in-up with Intersection Observer (100ms stagger)
- **Button hovers**: `transform: translateY(-2px)` + shadow increase
- **Counters**: easeOutCubic easing from 0 to target value over 2000ms
- **Ripples**: Circular expand animation on button click (600ms duration)

## Admin Dashboard Implementation

### CRUD Operations Pattern
```javascript
// GET - List with filters
fetch('tables/diagnosis_requests?page=1&limit=50&sort=created_at')

// POST - Create new
fetch('tables/diagnosis_requests', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(diagnosisData)
})

// PATCH - Update status
fetch(`tables/diagnosis_requests/${id}`, {
  method: 'PATCH',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ status: '진단완료' })
})

// DELETE - Remove entry
fetch(`tables/diagnosis_requests/${id}`, {
  method: 'DELETE'
})
```

### Dashboard Features
- Real-time statistics cards (total, pending, completed, today)
- Status filter dropdown + date range filters
- Pagination (50 records per page)
- CSV export for Google Sheets integration
- Modal detail view with full request information
- Inline status updates with color-coded badges

## Performance Considerations

- The only external resource is the Pretendard font CSS from jsDelivr (allowed in the CSP); no chart library or icon font
- Lazy image loading via Intersection Observer
- Minimal JavaScript execution on initial page load
- The score ring fill is a CSS transition and is skipped under `prefers-reduced-motion`
- Admin dashboard pagination prevents loading thousands of records

## Common Maintenance Tasks

### Adding a New Form Field to diagnosis.html
1. Add HTML input in diagnosis.html form
2. Update form submission handler to include new field in JSON payload
3. Update admin-bookings.html detail modal to display new field
4. Update data schema documentation above

### Modifying the Score Ring
- Ring markup: `system-check.html` (`#scoreDial`); drawing and colour class: `js/system-check.js` (`createScoreChart`, class `is-low` / `is-medium` / `is-high`)
- Ring styles: `css/page-system-check.css` (`.dial-*`)
- Grade thresholds (80, 60) live in `calculateScore`; keep the ring colours aligned with them and run `npm test`

### Changing CTA Destinations
- All major CTAs point to `diagnosis.html` (青diagnosis icon: `fa-stethoscope`)
- Update href attributes: `<a href="diagnosis.html">무료 예방 진단 받기</a>`
- Modal handlers in `js/main.js` - `handleCTAClick()` function

### Updating Contact Information
Files to update when contact details change:
- index.html (footer, contact section, JSON-LD schema)
- diagnosis.html (support info)
- admin-bookings.html (emergency contact)
- security-report-sample.html (머리 묶음의 고지 cover-note — 연락처는 여기에만 1회 표기)

### Monthly Report Template (security-report-sample.html, 2026-07 재설계, 2026-11 계약서식 용지)
- 데이터 기반 템플릿: 데이터는 `tools/report_data/sample.json`(항목 설명은 같은 폴더의 README.md)이고, 페이지 안의 `REPORT_DATA`는 `REPORT_DATA:BEGIN/END` 주석 사이를, 화면용 본문은 `REPORT_HTML:BEGIN/END` 주석 사이를 `npm run build:report`가 다시 쓴다(직접 고치지 않는다). 화면용 본문을 미리 써넣으므로 스크립트가 꺼져도 본문이 보이고, noscript 스타일이 접힌 장을 펼치고 펼침 버튼을 숨긴다. 실고객 보고서는 `npm run report -- --data <json> --out <폴더>`로 용지만 있는 `report.html`과 `report.pdf`를 만들며, 이때 미리 써넣은 본문은 비운다. 공개 저장소 보호를 위해 `is_sample=false`이고 경로가 저장소 안이면 거부한다
- 구성(고정): 머리 묶음(고객사, 제목, 문서 정보) → 1.경영 요약 → 2.수행 현황 → 3.자산 → 4.인프라 상세 → 5.백업·복구검증 → 6.수명·만료 → 7.미결 과제 → 8.고객 확인 (표지 한 쪽은 없고 첫 쪽 위에 머리 묶음이 놓인다. 쪽 수는 고정하지 않으며 인쇄할 때 내용 길이에 맞춰 정해진다. 샘플은 A4 4쪽)
- 웹에서는 3·4·6장이 기본 접힘(.detail-sec), 인쇄 시 자동 펼침 — 이 동작을 제거하지 말 것. 접힌 장의 버튼(`.sec-toggle`)은 펼침과 접기를 오가는 토글이고 `aria-expanded`를 갱신하며 누른 뒤에도 초점이 버튼에 남는다
- 표 머리칸은 `scope="col"`, 행 이름 칸은 `th scope="row"`다(`__tests__/reportPrerender.test.js`가 확인한다)
- 용지: my-auction의 채워서 PDF로 저장하는 서류(계약서식 `.doc-sheet`)와 같은 모양. 마크업은 `.doc-title`, `.doc-section`, `.doc-article`, `.doc-para`, `.doc-item`, `.doc-table`(`.doc-meta`, `.doc-ledger`, `.doc-sign`)이고 규칙은 `css/page-report.css`에 있다. 용지 안에서는 먹과 회색만 쓴다
- 웹 전용 "PDF로 저장" 버튼(`#print-btn`, 공용 `.btn`)이 `window.print()`를 연다. 정적 PDF 내려받기 링크는 그대로 둔다
- 쪽 번호: `@page` 여백 상자가 아니라 용지 안의 `.doc-leaf::after`가 CSS 카운터로 "- n / N -"을 아래 가운데에 찍는다. `is_sample`일 때는 렌더 스크립트가 넘긴 변수로 위 오른쪽에 "SAMPLE · 가상 데이터"를 찍는다. puppeteer 머리말·꼬리말 템플릿은 쓰지 않는다(`displayHeaderFooter: false`, `preferCSSPageSize: true`, `printBackground: true`)
- PDF 생성: 인쇄 CSS + puppeteer-core page.pdf(tools/build_report_pdf.js) → files/syscare-monthly-report-sample.pdf (샘플은 A4 4쪽)
- 첫 쪽 머리 묶음의 왼쪽 위와 둘째 쪽부터 각 쪽 머리에 고객사가 들어간다. 데이터의 `meta.customer_logo`(선택, 로고 파일 경로)가 있으면 머리 묶음에 로고, 없으면 상호(`meta.customer`)가 찍힌다. 고객용 생성기는 로고 파일을 결과 HTML 안에 넣는다
- 로고(표식과 직접 그린 SYSCARE 글자)는 `python tools/logo.py`가 모든 페이지의 헤더·푸터와 `images/logo.svg`에 써넣는다. HTML의 로고 SVG를 손으로 고치지 않는다
- 샘플 PDF는 `npm run build:report`로 다시 만든다(PDF 쪽 수가 렌더 스크립트가 나눈 쪽 수와 다르면 오류로 끝나고 기존 파일을 바꾸지 않는다). 이 명령이 `python tools/report_pages.py`까지 실행해 랜딩의 보고서 쪽 그림(images/report-*.webp)도 다시 만든다. 랜딩 머리칸의 구성도 SVG는 `python tools/hero_map.py syscare_v0.1/index.html`로 다시 만든다
- 인쇄: `@page` 여백은 0이고 여백은 `.doc-leaf` 안쪽 여백으로 만든다(인쇄 창의 여백 설정과 무관). 인쇄 직전에 렌더 스크립트의 `preparePrint()`가 용지에 `.pm` 클래스를 붙이고(인쇄용 치수: 본문 11pt, 표 10pt), 소제목 묶음의 높이를 재서 A4 쪽을 위에서부터 채운다. 마지막 쪽이 3분의 1도 차지 않으면 간격과 글자를 조금 줄여(글자는 7%까지) 쪽 수를 하나 줄이고, 줄지 않으면 쪽마다 고르게 나눈다. 인쇄가 끝나면 화면용 구조로 되돌린다. PDF 도구는 찍기 전에 `window.preparePrint()`를 부른다. 용지 폭을 넘는 요소가 있으면 Chrome이 문서 전체를 축소해 찍으므로(SAMPLE 표시가 그랬다) 넘치는 요소를 만들지 않는다
- 샘플에는 SAMPLE 워터마크·가상 데이터 고지 필수. 실고객 데이터로 쓸 때 meta.is_sample=false
- 상태 표기는 기호+텍스트 배지(정상/관찰/주의/조치 필요/긴급)이며 색이 아니라 테두리와 먹 채움으로 단계를 나눈다(크기는 모두 같음, 기호는 CSS 마스크 SVG). 색상만으로 구분 금지
- 용지의 글꼴은 화면과 인쇄 모두 Pretendard다(명조를 쓰지 않는다). 표 머리칸 정렬은 렌더 스크립트가 첫 내용 줄의 `amount`, `ctr` 클래스를 머리칸에 옮겨 맞춘다
- 보고서 본문에 상담 CTA·연락처 반복 금지 (웹 전용 .web-only 영역에만)
- privacy.html (개인정보 보호책임자 연락처)

## SEO & Regional Optimization

### Local SEO Strategy
**Target Region**: 세종특별자치시, 대전광역시, 충청남도(천안, 아산), 충청북도(청주)

The site is optimized for regional search visibility targeting SMBs in the Sejong-Daejeon-Chungcheong area:

### Key SEO Elements in index.html

**1. Structured Data (JSON-LD Schema)**
- Location: `<head>` section after custom CSS
- Type: `LocalBusiness` schema
- Critical fields:
  - `areaServed`: Array of cities (세종특별자치시, 대전광역시, 천안시, 아산시, 청주시)
  - `address`: 세종특별자치시 집현중앙7로 6, B동 609호
  - `openingHours`: Mo-Fr 09:00-18:00
  - `knowsAbout`: 전산 유지보수, 서버 점검, 네트워크 관리, 백업 및 복구검증
- **DO NOT** add `aggregateRating` or review counts without real, verifiable review data
- **DO NOT** modify schema structure without validating at schema.org/validator

**2. Page Structure** (2026-11 전산 담당자 부재 중심 개편 — 구역 추가 금지)
- `#hero`: H1 "전산 담당자가 필요할 때, SYSCARE" + 머리칸 + CTA 2개 + 보고서 샘플 글자 링크 (100vh 금지)
- `#scope` H2 "담당자가 없으면 생기는 일": 고충과 맡는 일
- `#trust` H2 "검증 가능한 운영": 근거, 보고서 발췌, 신뢰 후 CTA 1회
- `#support` H2 "필요한 만큼만 맡길 수 있습니다": 지원 방식과 비용 기준(금액은 적지 않고 "환경 확인 후 견적 안내", 상세는 regular-checkup.html)
- `#process` H2 "시작하는 방법": 상담 절차 3단계. 이어서 `#faq` H2 "자주 묻는 질문"(`<details>` 9개)
- `#cta` H2 "회사 정보와 가장 불편한 점을 남겨 주세요": 최종 CTA. 그 외 sticky 헤더(.site-header) + 모바일 하단 고정 바(.mobile-cta-bar)
- 모든 페이지 첫머리에 "본문으로 건너뛰기" 링크(`.skip-link`)가 있고 `main`은 `id="main"`, `tabindex="-1"`이다
- 헤더는 `position: sticky` — fixed로 되돌리면 Hero 가림 버그 재발
- 가상 후기·기관 배지 섹션은 제거됨. 실제 고객 동의를 받은 후기와 증빙 가능한
  인증만 추가할 것 (익명 사례는 "익명 사례"임을 명시)
- 문구는 짧은 명사형 우선 (카드 설명 1줄, "관리합니다/제공합니다"형 서술 지양)

**3. CTA Buttons** (이름 통일 — 혼용 금지)
- Primary CTA: **"무료 상담 문의"** → diagnosis.html (유일한 전환 CTA 명칭)
- Secondary CTA: **"전화 상담"** → tel:010-3861-8079
- 배치: Hero · 신뢰 구역 이후 1회 · 최종 구역 · 모바일 하단 바 (모든 카드에 CTA 금지)
- 공포·긴급성 문구(마지막 기회, 한정 특가 등) 사용 금지

### SEO Maintenance Guidelines

**When adding new content:**
1. Include regional keywords naturally: 세종, 대전, 충청도, 천안, 청주, 아산
2. Maintain semantic HTML hierarchy (H1 → H2 → H3)
3. Update JSON-LD schema if business info changes

**Title & Meta Description Pattern:**
- Title format: `SYSCARE | [서비스] [지역] [타겟고객]`
- Meta description: Include region + value prop + CTA within 155 characters
- Current title: "세종·대전·청주·천안·아산 중소기업 전산 담당 | 전산 유지보수 SYSCARE"

**Regional Keyword Density:**
- Primary: 세종, 대전, 충청도
- Secondary: 천안, 청주, 아산, 세종특별자치시, 대전광역시
- Target density: 1-2% (natural integration, avoid keyword stuffing)

### AI Search Engine Optimization
Structured data optimizes for:
- ChatGPT, Perplexity, Google AI Overviews
- Local business queries: "세종 전산 관리", "대전 IT 유지보수"
- Trust signals: 검증 가능한 회사 정보, 서비스 지역, 실제 제공 범위 (가짜 평점·후기 금지)

---

## Analytics & Performance Tracking

### Google Analytics 4 (GA4) Implementation

**Setup Status**: ✅ Implemented (2025-01-15)

#### Tracking Code Location
GA4 tracking code installed in `<head>` section of all HTML files:
- index.html, diagnosis.html, system-check.html
- diagnosis_success.html, regular-checkup.html
- security-report-sample.html, admin-bookings.html

**Measurement ID**: `G-XXXXXXXXXX` (replace with actual ID from GA4 console)

#### Core Events Tracked

**1. Conversion Events (Primary)**
- `generate_lead` - Diagnosis form submission (diagnosis.html)
  - Triggers: On successful Formspree submission
  - Parameters: event_category, event_label, value, currency, form_type
  - Location: diagnosis.html inline script (line ~490)

**2. Engagement Events**
- `cta_click` - CTA button clicks to diagnosis.html
  - Triggers: Click on any `<a href="diagnosis.html">` link
  - Parameters: event_label (button text), button_location (section ID)
  - Location: js/main.js - `initCTAButtons()` function

- `assessment_completed` - System check completion
  - Triggers: After calculateScore() in system-check.js
  - Parameters: risk_level, score, has_contact_info
  - Location: js/system-check.js - `processAssessment()` function

- `form_submit_start` - Diagnosis form submission initiated
  - Triggers: On form submit (before API call)
  - Location: diagnosis.html inline script (line ~418)

**3. Automatic Events (Enhanced Measurement)**
Enable in GA4 console:
- Page views (automatic)
- Scrolls (90% depth)
- Outbound clicks
- File downloads
- Form interactions (form_start, form_submit)

#### Custom Dimensions to Configure in GA4

Recommended custom dimensions:
1. **button_location** - Where on page CTA was clicked
2. **risk_level** - System check risk level (low/medium/high)
3. **form_type** - Type of form submitted
4. **destination** - Target page for navigation events

### Google Search Console

**Setup Status**: ✅ Ready for verification

#### Verification Methods

**Option 1: DNS Verification** (Recommended for domain property)
- Add TXT record to domain DNS settings
- Covers all subdomains and protocols (http/https)

**Option 2: HTML Meta Tag** (Already added)
- Verification meta tag in `<head>` of all HTML files
- Replace `PASTE_YOUR_VERIFICATION_CODE_HERE` with actual code from GSC

#### Sitemap Configuration

**Location**: `syscare_v0.1/sitemap.xml`

**Included Pages**:
- index.html (priority 1.0)
- diagnosis.html (priority 0.9) - PRIMARY CONVERSION PAGE
- system-check.html (priority 0.8)
- regular-checkup.html (priority 0.7)
- security-report-sample.html (priority 0.6)
- diagnosis_success.html (priority 0.3)

**Excluded Pages**:
- admin-bookings.html (admin only)
- booking.html (legacy, deprecated)
- consultation.html (legacy, deprecated)

**Submit to GSC**: `https://yourdomain.com/sitemap.xml`

#### Robots.txt Configuration

**Location**: `syscare_v0.1/robots.txt`

**Disallowed paths**:
- /admin-bookings.html (sensitive admin page)
- /diagnosis_success.html (thank you page - no direct search traffic needed)
- /booking.html (legacy page)
- /consultation.html (legacy page)

### Target Keywords & Tracking

**Primary Keywords** (Monitor in GSC Performance report):
1. 세종 전산 관리
2. 대전 IT 유지보수
3. 충청 전산 보안
4. 세종 IT 관리
5. 대전 전산 유지보수

**Secondary Keywords**:
- 세종 랜섬웨어 예방
- 대전 서버 관리
- 천안 IT 아웃소싱
- 청주 전산실 관리
- 세종 네트워크 보안

**Long-tail Keywords**:
- 세종 중소기업 전산 관리
- 대전 전산 장애 예방
- 충청도 IT 전문 업체
- 세종시 무료 전산 진단

### Regional Traffic Segmentation

**Target Cities** (GA4 Custom Segment):
- 세종특별자치시 (Sejong)
- 대전광역시 (Daejeon)
- 천안시 (Cheonan)
- 청주시 (Cheongju)
- 아산시, 공주시, 논산시, 계룡시

**GA4 Segment Configuration**:
1. Explore > Create custom segment
2. Name: "타겟 지역 (세종·대전·충청)"
3. Condition: City matches any of [above cities]
4. Use in all funnel and exploration reports

### Key Performance Indicators (KPIs)

**Traffic Goals**:
- Total monthly visitors: 3,000-5,000
- Target region visitors: 40-50% of total
- Organic search traffic: 60%+

**Conversion Goals**:
- Diagnosis form submissions: 30-50/month
- Overall conversion rate: 2-3%
- Phone inquiries: 10-15/month

**Engagement Goals**:
- Average session duration: 2m 30s+
- Bounce rate: <50%
- Pages per session: 2.5+

**Keyword Goals**:
- Top 5 ranking: 5-7 keywords
- Top 10 ranking: 15-20 keywords
- Average CTR: 5%+

### Monitoring Schedule

**Daily** (10 min):
- GA4 Realtime report (anomaly detection)
- Form submission count (target: 5+ per day)
- Check error notifications

**Weekly** (30 min, Mondays):
- GSC keyword ranking spreadsheet update
- Regional traffic comparison (week-over-week)
- Conversion funnel analysis
- Identify 3 action items

**Monthly** (2 hours, first week):
- Regional ROI analysis
- Content performance evaluation (CTR, rankings)
- User behavior patterns (path exploration)
- Technical SEO audit (Core Web Vitals, indexing)

**Quarterly** (4 hours, first week):
- Goal achievement evaluation
- Competitor analysis
- New content planning (data-driven topics)
- Strategy adjustment for next quarter

### Useful Dashboards

**Looker Studio Templates**:
1. Regional Performance Dashboard
   - Map: Users by city
   - Table: City, users, conversions, conversion rate
   - Time series: Daily trend by region

2. Conversion Funnel Dashboard
   - Funnel: Landing → CTA click → Diagnosis page → Form start → Conversion
   - Breakdown by: Device, source, region

3. Keyword Performance Dashboard
   - GSC data: Keyword, impressions, clicks, CTR, position
   - Trend: Ranking changes over time
   - Opportunities: High impressions + low CTR

### Debug Mode

**Enable GA4 Debug Mode** (for testing):
```javascript
gtag('config', 'G-XXXXXXXXXX', {
  'debug_mode': true
});
```

View events in: GA4 Console > Admin > DebugView

**Test Checklist**:
1. Page view events firing on all pages
2. `cta_click` event when clicking diagnosis CTA
3. `form_submit_start` when submitting form
4. `generate_lead` after successful submission
5. `assessment_completed` after system check

### Troubleshooting

**If data not appearing in GA4**:
1. Check browser console for JavaScript errors
2. Verify gtag.js loads (Network tab)
3. Confirm Measurement ID is correct
4. Check ad blockers disabled
5. Wait 48-72 hours for initial data processing

**If GSC not indexing**:
1. Verify robots.txt allows crawling
2. Submit individual URLs via URL Inspection tool
3. Check sitemap.xml format is valid
4. Ensure server allows Googlebot
5. Wait 1-2 weeks for new sites

### Documentation Reference

See **ANALYTICS_IMPLEMENTATION_GUIDE.md** (root directory) for:
- Detailed setup instructions
- Code snippets for custom events
- Advanced tracking (call tracking, heatmaps, UTM parameters)
- Optimization strategies
- Complete troubleshooting guide
