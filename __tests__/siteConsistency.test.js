// 공개 페이지의 일관성 점검: 전화번호, 사업자 정보, 상담 버튼 문구, 링크, 사이트맵, 이미지 속성.
// 실행: npm run check:site (npm test에도 포함)
const fs = require('fs');
const path = require('path');

const siteRoot = path.join(__dirname, '..', 'syscare_v0.1');
const PAGES = [
  'index', 'diagnosis', 'diagnosis_success', 'regular-checkup',
  'system-check', 'privacy', 'security-report-sample', 'admin-bookings',
].map((name) => name + '.html');

const read = (rel) => fs.readFileSync(path.join(siteRoot, rel), 'utf8');
const html = Object.fromEntries(PAGES.map((p) => [p, read(p)]));

const PHONE = '010-3861-8079';
const BUSINESS_FIELDS = ['상호', '대표자', '사업자등록번호', '통신판매업신고', '주소'];

// 알려진 예외: 테스트가 통과하도록 숨기는 것이 아니라 판단이 필요한 항목을 이름 붙여 남긴다.
const KNOWN = {
  // 상담 버튼 문구의 허용 목록 밖이지만 현재 쓰이는 것. 문구 통일 여부는 운영자 판단이 필요하다.
  ctaTextExceptions: [],
  // 앵커 대상이 정적 HTML에는 없고 스크립트가 만드는 경우 'page.html#id'
  anchorExceptions: [],
};

const stripTags = (s) => s.replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();

function anchors(source) {
  return [...source.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)].map((m) => ({
    attrs: m[1],
    href: (m[1].match(/\bhref\s*=\s*["']([^"']*)["']/) || [])[1],
    aria: (m[1].match(/\baria-label\s*=\s*["']([^"']*)["']/) || [])[1],
    text: stripTags(m[2]),
  }));
}

describe('phone number', () => {
  test.each(PAGES)('%s uses only one phone number', (page) => {
    const source = html[page];
    const telLinks = [...source.matchAll(/href=["']tel:([^"']+)["']/g)].map((m) => m[1]);
    expect(telLinks.length).toBeGreaterThan(0);
    for (const tel of telLinks) expect(tel).toBe(PHONE);

    // 화면 표기: placeholder 속성 안의 예시 번호는 제외
    const visible = source.replace(/placeholder=["'][^"']*["']/g, '');
    const shown = [...visible.matchAll(/(?:\+82[-\s]?)?0?1\d[-\s]?\d{3,4}[-\s]?\d{4}/g)].map((m) => m[0]);
    for (const n of shown) {
      expect(n.replace(/\D/g, '').replace(/^82/, '0')).toBe(PHONE.replace(/\D/g, ''));
    }
  });
});

describe('business information in footers', () => {
  const extract = (source, field) => {
    const m = source.match(new RegExp(field + ':\\s*([^<|]+)'));
    return m ? m[1].replace(/\s+/g, ' ').trim() : null;
  };

  test.each(PAGES)('%s has every business field', (page) => {
    for (const field of BUSINESS_FIELDS) {
      expect({ page, field, value: extract(html[page], field) }).toEqual(
        expect.objectContaining({ value: expect.any(String) })
      );
    }
  });

  test.each(BUSINESS_FIELDS)('%s is identical across pages', (field) => {
    const values = new Set(PAGES.map((p) => extract(html[p], field)));
    expect([...values]).toHaveLength(1);
  });
});

describe('consultation buttons', () => {
  const ALLOWED = new Set(['15분 상담 신청', '전화 상담']);

  test('buttons to diagnosis.html and tel: links use only the two approved labels', () => {
    const offenders = [];
    for (const page of PAGES) {
      for (const a of anchors(html[page])) {
        const toDiagnosis = /(^|\/)diagnosis(\.html)?(\?[^#]*)?$/.test(a.href || '');
        const toTel = /^tel:/.test(a.href || '');
        if (!toDiagnosis && !toTel) continue;
        // 버튼만 검사한다: btn, cta, header-cta 같은 클래스를 가진 링크
        if (!/class=["'][^"']*(btn|cta)[^"']*["']/.test(a.attrs)) continue;
        // 글이 없는 아이콘 링크는 aria-label로 판단한다
        const label = a.text || a.aria || '';
        if (ALLOWED.has(label)) continue;
        if (toTel && !a.text && /전화 상담/.test(a.aria || '')) continue;
        if (KNOWN.ctaTextExceptions.includes(`${page}|${label}`)) continue;
        offenders.push(`${page}: "${label}" -> ${a.href}`);
      }
    }
    expect(offenders).toEqual([]);
  });
});

describe('local links', () => {
  const redirects = new Set(
    read('_redirects').split('\n')
      .map((l) => l.trim())
      .filter((l) => l && !l.startsWith('#'))
      .map((l) => l.split(/\s+/)[0])
      .filter((p) => p.startsWith('/') && !p.includes('*'))
  );

  const idsOf = (file) => {
    const ids = new Set();
    for (const m of read(file).matchAll(/\s(?:id|name)\s*=\s*["']([^"']+)["']/g)) ids.add(m[1]);
    return ids;
  };

  const refs = (source) => [
    ...[...source.matchAll(/<(?:a|link|area)\b[^>]*?\bhref\s*=\s*["']([^"']*)["']/g)].map((m) => m[1]),
    ...[...source.matchAll(/<(?:script|img|source|iframe|video|audio)\b[^>]*?\bsrc\s*=\s*["']([^"']*)["']/g)].map((m) => m[1]),
  ];

  const isExternal = (u) => /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(u);

  test.each(PAGES)('%s: every local href/src and anchor exists', (page) => {
    const missing = [];
    for (const raw of refs(html[page])) {
      if (!raw || isExternal(raw)) continue;
      const [beforeHash, hash] = raw.split('#');
      const target = beforeHash.split('?')[0];
      let file = target === '' ? page : target.replace(/^\//, '');
      if (file === '') file = 'index.html';
      const redirected = target.startsWith('/') && redirects.has(target);
      if (!redirected && !fs.existsSync(path.join(siteRoot, file))) {
        missing.push(`${raw} (파일 없음)`);
        continue;
      }
      if (hash && !redirected && /\.html$/.test(file)) {
        if (!idsOf(file).has(hash) && !KNOWN.anchorExceptions.includes(`${file}#${hash}`)) {
          missing.push(`${raw} (앵커 없음)`);
        }
      }
    }
    expect(missing).toEqual([]);
  });
});

describe('sitemap', () => {
  const xml = read('sitemap.xml');
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

  test('has entries and every address maps to an existing file', () => {
    expect(locs.length).toBeGreaterThan(0);
    for (const loc of locs) {
      expect(loc.startsWith('https://syscare.co.kr/')).toBe(true);
      const rel = loc.replace('https://syscare.co.kr/', '') || 'index.html';
      expect({ loc, exists: fs.existsSync(path.join(siteRoot, rel)) }).toEqual({ loc, exists: true });
    }
  });

  test('every lastmod is a valid date', () => {
    for (const m of xml.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)) {
      expect(m[1]).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(Number.isNaN(Date.parse(m[1]))).toBe(false);
    }
  });
});

describe('images', () => {
  test.each(PAGES)('%s: every <img> has width, height and alt', (page) => {
    const bad = [];
    for (const m of html[page].matchAll(/<img\b[^>]*>/g)) {
      const tag = m[0];
      for (const attr of ['width', 'height', 'alt']) {
        if (!new RegExp('\\s' + attr + '\\s*=').test(tag)) bad.push(`${attr} 없음: ${tag.slice(0, 100)}`);
      }
    }
    expect(bad).toEqual([]);
  });
});
