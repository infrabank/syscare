# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

SYSCARE is a Korean IT system management service landing page focused on prevention rather than recovery ("복구가 아니라, 애초에 막는 게 전산의 일입니다"). The main application is a static website built with HTML5, CSS3, vanilla JavaScript, and a hand-written stylesheet set (`css/checksheet.css`, `css/sheet-pages.css`, `css/page-*.css`; the design system is recorded in the root `DESIGN.md`). The self-check score ring is inline SVG; there is no external chart library. Tailwind CSS is only used by legacy pages (see Building CSS).

**Repository Structure:**
- `syscare_v0.1/` - Main web application (see [syscare_v0.1/CLAUDE.md](syscare_v0.1/CLAUDE.md) for detailed documentation)
- `__tests__/` - Jest test suite for business logic validation
- Root-level package.json - Testing infrastructure only

## Development Commands

### Testing
```bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run specific test file
npm test -- calculateScore.test.js
```

### Local Development
The web application itself requires no build process, but its Tailwind CSS is compiled ahead of time (see below). To run locally:
```bash
cd syscare_v0.1

# Start local server (choose one)
python -m http.server 8000
npx serve .

# Then open http://localhost:8000
```

### Operator Tools
루트에서 실행한다. 스크립트는 `tools/`에 있고 Chrome이 필요한 것은 `puppeteer-core`와 시스템 Chrome(경로는 환경변수 `CHROME_PATH`로 지정 가능)을 쓴다.
```bash
npm run build:report   # sample.json을 샘플 페이지에 반영(화면용 본문 미리 쓰기), 샘플 PDF와 랜딩 쪽 그림 재생성, 응답 헤더 해시 갱신
npm run build:headers  # _headers의 CSP 해시만 다시 계산 (인라인 스크립트를 고친 뒤)
npm run report -- --data <json> --out <폴더>   # 실제 고객 보고서 report.html + report.pdf (저장소 밖 경로만)
npm run check:site     # 전화번호, 사업자 정보, 상담 버튼, 링크, 사이트맵, 이미지 속성 점검(jest)
npm run build:sitemap  # sitemap.xml의 lastmod를 git 마지막 수정일로 갱신
npm run shots [-- 쪽이름]   # 공개 페이지 1440px, 390px 전체 캡처 (.impeccable/review/shots/)
npm run check:deploy [-- --wait 초]   # 운영 사이트와 HEAD 파일 비교
npm run check:live     # 배포 뒤에 운영 사이트를 실제 브라우저로 열어 보안 헤더, 콘솔 오류와 CSP 위반, 인라인 스크립트 실행 여부 확인
```

### Building CSS
Run from the repo root whenever HTML markup or JS template classes change:
```bash
npm run build:css   # one-time build, writes syscare_v0.1/css/tailwind.css
npm run watch:css   # rebuild on change while editing
```
`syscare_v0.1/css/tailwind.css` is a committed build artifact, not a CDN script. Netlify has no build step for this repo, so the compiled file must be regenerated and committed any time markup or class names change.

## Architecture

### Testing Architecture
- **Framework**: Jest 29.7.0
- **Test Location**: `__tests__/` (7 files, 89 tests)
  - `calculateScore.test.js`, `assessmentHandoff.test.js`: scoring and the hand-off summary to the consult form
  - `systemCheckPage.test.js`: self-check progress (10 questions, result button opens at 8) and the inline SVG ring
  - `reportPrerender.test.js`: `build:report` prerendered body between the `REPORT_HTML` markers
  - `contentIntegrity.test.js`, `siteConsistency.test.js`: site copy, links, sitemap, images
  - `publicSiteQuality.test.js`: required-field disclosure, service regions, skip links, footer, `_headers` CSP hash match
- **Main Module Under Test**: `syscare_v0.1/js/system-check.js` - Risk assessment scoring algorithm
- **Test Coverage**: Score calculation, risk level classification, recommendation generation, plus page-level checks of the built HTML, CSS and `_headers`

### Key Test Scenarios
1. **Low Risk**: High-scoring configurations (score: 100, enterprise-grade security)
2. **High Risk**: Missing critical safeguards (score: 25, no backup/security)
3. **Medium Risk**: Partially prepared environments (score: 61, basic protections)
4. **Edge Cases**: Single-value vs array responses for optional fields

### Business Logic Under Test
The `calculateScore()` function evaluates IT infrastructure across 9 dimensions:
- Employee count, OS diversity, server count
- Network management level
- Backup frequency (realtime > daily > manual > none)
- Security solutions (enterprise > firewall > antivirus > none)
- Update strategy (automated > scheduled > manual > none)
- Current issues (security/data/network/performance/backup)
- IT manager availability (full-time > part-time > external > none)

**Risk Levels:**
- Low: score ≥ 80
- Medium: 60 ≤ score < 80
- High: score < 60

## Code Conventions

### Language Strategy
- **User-facing text**: 100% Korean
- **Code (variables, functions, classes)**: English
- **Test descriptions**: English (Jest convention)
- **Assertions**: Use Korean strings when validating user-facing messages

### Testing Conventions
- Use descriptive test names: "returns low risk with high-scoring configuration"
- Test complete objects with `toEqual()`, not just individual properties
- Use `arrayContaining()` for recommendation validation (order may vary)
- Test both array and single-value inputs for flexibility

## Adding New Tests

When adding tests for new features in `syscare_v0.1/`:

1. **Create test file** in `__tests__/` matching the source file name:
   ```javascript
   const { functionName } = require('../syscare_v0.1/js/source-file');
   ```

2. **Follow existing patterns**:
   - Group related tests with `describe()`
   - Use `test()` (not `it()`) for consistency
   - Test happy path, edge cases, and error states

3. **Validate Korean output**: Ensure recommendation messages match exactly:
   ```javascript
   expect(result.recommendations).toContain('즉시 백업 시스템을 구축하세요.');
   ```

## Important Notes

- The root `package.json` is for testing only - the web app has no build dependencies
- All web application code resides in `syscare_v0.1/` - refer to [syscare_v0.1/CLAUDE.md](syscare_v0.1/CLAUDE.md) for:
  - Form submission workflows (dual Formspree + REST API)
  - Self-check score ring (inline SVG) implementation details
  - Admin dashboard CRUD operations
  - SEO and regional optimization strategy
  - Complete file structure and page descriptions
  - **Analytics & Performance Tracking** (GA4, Search Console setup and monitoring)
- Tests use CommonJS (`require`) while production code uses ES6 modules
- Test data should reflect real-world Korean business scenarios

## Analytics Implementation

### Status: Not Loaded (2026-07 신뢰성 개편에서 제거, commit 26311cc)

GA4는 사이트에서 로드하지 않는다. `syscare_v0.1/CLAUDE.md`의 "Current Security State" 절이 이 사안의 기준 문서다.

- 어떤 HTML 파일에도 `gtag.js` 스크립트나 Measurement ID가 없다.
- `js/main.js`, `js/system-check.js`, `diagnosis.html`의 `gtag('event', ...)` 호출은 `typeof gtag === 'function'` 가드 뒤에 남아 있어, gtag가 없으면 아무 동작도 하지 않는다. 코드를 지우지 않고 재활성화 지점으로만 남겨둔 상태다.
- Search Console 인증 메타 태그도 placeholder 상태로 실제 배포에 넣지 않는다.

분석 도구를 다시 넣으려면 동의 배너와 기본 거부(default-denied) 설계, 정확한 개인정보 처리방침 고지를 먼저 갖춘 뒤에만 진행한다.

**참고 문서**:
- [syscare_v0.1/CLAUDE.md](syscare_v0.1/CLAUDE.md) - Current Security State, Analytics 관련 세부 사항
- [ANALYTICS_IMPLEMENTATION_GUIDE.md](ANALYTICS_IMPLEMENTATION_GUIDE.md) - 재도입 시 참고할 설정 가이드(현재 미적용 상태 기준으로 다시 검토 필요)
