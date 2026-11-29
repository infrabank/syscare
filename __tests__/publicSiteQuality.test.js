// 공개 사이트 감사 후속 점검: 신청서 필수 항목 고지, 방문 지역, 건너뛰기 링크, 푸터 표기, 응답 헤더.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const siteRoot = path.join(__dirname, '..', 'syscare_v0.1');
const read = (name) => fs.readFileSync(path.join(siteRoot, name), 'utf8').replace(/\r\n/g, '\n');

// 이 작업에서 공용 부품을 직접 고치는 여섯 페이지
const OWN_PAGES = ['index', 'diagnosis', 'diagnosis_success', 'regular-checkup', 'privacy', 'admin-bookings']
  .map((n) => n + '.html');
// booking.html, consultation.html은 _redirects가 diagnosis.html로 보내는 옛 페이지라 제외한다
const ALL_PAGES = fs.readdirSync(siteRoot).filter((n) => n.endsWith('.html') && !['booking.html', 'consultation.html'].includes(n));

const stripTags = (s) => s.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();

describe('consultation form: required fields match the notices', () => {
  const diagnosis = read('diagnosis.html');
  const privacy = read('privacy.html');

  // 필수 표시(*)가 붙은 라벨과 legend. 동의 칸은 별도 고지 대상이라 제외한다
  const requiredLabels = [
    ...diagnosis.matchAll(/<(?:label|legend)\b[^>]*>([^<]*(?:<span[^>]*>[^<]*<\/span>[^<]*)*?)<span class="req">\*<\/span>/g),
  ].map((m) => stripTags(m[1]).replace(/^가장\s+/, ''));

  test('the form marks exactly five required fields', () => {
    expect(requiredLabels).toEqual(['회사명', '담당자명', '연락처', '사업장 지역', '불편한 문제']);
  });

  test('the consent notice lists every required field', () => {
    const notice = diagnosis.match(/필수 항목: ([^|<]+?)\s*\|/)[1];
    expect(notice.split(',').map((s) => s.trim())).toEqual(requiredLabels);
  });

  test('the privacy policy lists every required field', () => {
    const row = privacy.match(/<td>필수<\/td>\s*<td>([^<]+)<\/td>/)[1];
    expect(row.split(',').map((s) => s.trim())).toEqual(requiredLabels);
  });

  test('every required control has an error element wired with aria-describedby', () => {
    for (const id of ['f-company', 'f-name', 'f-phone', 'f-region']) {
      const tag = diagnosis.match(new RegExp('<(?:input|select)[^>]*id="' + id + '"[^>]*>'))[0];
      const describedby = tag.match(/aria-describedby="([^"]+)"/);
      expect(describedby).not.toBeNull();
      expect(diagnosis).toMatch(new RegExp('<p id="' + describedby[1] + '" class="error"'));
    }
    expect(diagnosis).toMatch(/<p id="concernError" class="error" role="alert"/);
    expect(diagnosis).toMatch(/<p id="consentError" class="error" role="alert"/);
  });

  test('a failed response is never resent and requests have a time limit', () => {
    const script = diagnosis.slice(diagnosis.lastIndexOf('<script>'));
    expect(script).toContain('AbortController');
    expect(script).not.toMatch(/if\s*\(\s*!response\.ok\s*\)\s*\{[^}]*fetch\(/);
    // 재전송은 네트워크 오류(예외)를 잡은 catch 안에만 있다
    expect(script.match(/await post\(/g)).toHaveLength(2);
    expect(script).toMatch(/catch \(networkError\)[\s\S]*await post\(/);
  });
});

describe('service area is the same on screen and in structured data', () => {
  const AREAS = ['세종', '대전', '청주', '천안', '아산'];
  const index = read('index.html');
  const diagnosis = read('diagnosis.html');
  const normalize = (name) => name.replace(/(특별자치시|광역시|시)$/, '');

  test('JSON-LD areaServed lists the five operator-confirmed cities', () => {
    const ld = JSON.parse(index.match(/<script type="application\/ld\+json">\s*([\s\S]*?)<\/script>/)[1]);
    const served = ld.areaServed.map((a) => normalize(a.name));
    expect([...served].sort()).toEqual([...AREAS].sort());
  });

  test('the application form offers the same cities in this order, then the two catch-all options', () => {
    const select = diagnosis.match(/<select id="f-region"[\s\S]*?<\/select>/)[0];
    const options = [...select.matchAll(/<option value="([^"]*)">/g)].map((m) => m[1]).filter(Boolean);
    expect(options).toEqual(['세종', '대전', '청주', '천안', '아산', '충청권 기타', '그 외 지역']);
  });

  test('the landing page FAQ names the same cities', () => {
    const text = stripTags(index.match(/방문 가능 지역은 어디인가요\?[\s\S]*?<\/details>/)[0]);
    for (const area of AREAS) expect(text).toContain(area);
  });
});

describe('shared page parts on the six edited pages', () => {
  test.each(OWN_PAGES)('%s has a skip link to main, a labelled new-window link and the current year', (page) => {
    const html = read(page);
    expect(html).toMatch(/<body[^>]*>\s*<a class="skip-link" href="#main">본문으로 건너뛰기<\/a>/);
    expect(html).toMatch(/<main id="main" tabindex="-1">/);
    expect(html).toContain('(주)마이로켓<span class="sr-only"> (새 창)</span></a>');
    expect(html).toContain('&copy; 2026 SYSCARE');
    expect(html).not.toContain('&copy; 2025');
  });

  test('the shared stylesheet keeps focused elements clear of the fixed header and bottom bar', () => {
    const css = read('css/checksheet.css');
    expect(css).toMatch(/scroll-padding-top:\s*84px/);
    expect(css).toMatch(/scroll-padding-bottom:\s*calc\(88px/);
    expect(css).toMatch(/\.skip-link:focus\s*\{\s*transform:\s*none/);
  });

  test('header menu thresholds move with the text size (rem container queries)', () => {
    const css = read('css/checksheet.css');
    expect(css).toMatch(/@container \(min-width: 53\.75rem\)/);
    expect(css).not.toMatch(/@media \(min-width: 860px\)/);
  });
});

describe('response headers (_headers)', () => {
  const text = read('_headers');
  const blocks = {};
  let current = null;
  for (const line of text.split('\n')) {
    if (!line.trim() || line.trim().startsWith('#')) continue;
    if (!/^\s/.test(line)) { current = line.trim(); blocks[current] = blocks[current] || {}; continue; }
    const i = line.indexOf(':');
    blocks[current][line.slice(0, i).trim().toLowerCase()] = line.slice(i + 1).trim();
  }
  const all = blocks['/*'];

  test('every path gets the security headers', () => {
    expect(all['x-content-type-options']).toBe('nosniff');
    expect(all['referrer-policy']).toBe('strict-origin-when-cross-origin');
    expect(all['x-frame-options']).toBe('DENY');
    expect(all['content-security-policy']).toContain("frame-ancestors 'none'");
  });

  test('the content security policy allows only the resources the pages use', () => {
    const csp = Object.fromEntries(
      all['content-security-policy'].split(';').map((d) => d.trim()).filter(Boolean)
        .map((d) => [d.split(' ')[0], d.split(' ').slice(1)])
    );
    expect(csp['default-src']).toEqual(["'self'"]);
    expect(csp['script-src']).not.toContain("'unsafe-inline'");
    expect(csp['script-src'].join(' ')).not.toContain('jsdelivr');
    expect(csp['font-src']).toEqual(['https://cdn.jsdelivr.net']);
    expect(csp['style-src']).toEqual(expect.arrayContaining(["'self'", 'https://cdn.jsdelivr.net']));
    expect(csp['connect-src']).toEqual(expect.arrayContaining(['https://formspree.io']));
    expect(csp['object-src']).toEqual(["'none'"]);
    expect(csp['base-uri']).toEqual(["'self'"]);
  });

  test('every inline script is covered by a hash in script-src', () => {
    const scriptSrc = all['content-security-policy'].match(/script-src ([^;]+)/)[1];
    const missing = [];
    for (const page of ALL_PAGES) {
      const html = read(page);
      for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
        if (/\bsrc=/.test(m[1]) || /ld\+json/.test(m[1])) continue;
        const hash = "'sha256-" + crypto.createHash('sha256').update(m[2], 'utf8').digest('base64') + "'";
        if (!scriptSrc.includes(hash)) missing.push(page + ' ' + hash);
      }
    }
    expect(missing).toEqual([]);
  });

  test('static assets get a short cache lifetime', () => {
    for (const p of ['/css/*', '/js/*', '/images/*', '/files/*']) {
      expect(blocks[p]['cache-control']).toMatch(/max-age=\d{2,4}\b/);
      expect(blocks[p]['cache-control']).toContain('must-revalidate');
    }
  });

  test('the existing noindex rules remain', () => {
    expect(blocks['/admin-bookings.html']['x-robots-tag']).toBe('noindex, nofollow');
    expect(blocks['/diagnosis_success.html']['x-robots-tag']).toBe('noindex');
  });
});
