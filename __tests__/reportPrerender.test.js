const fs = require('fs');
const path = require('path');
const { buildStandaloneHtml, extractBody, BODY_RE } = require('../tools/build_report');

const ROOT = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(ROOT, 'syscare_v0.1', 'security-report-sample.html'), 'utf8').replace(/\r\n/g, '\n');
const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools', 'report_data', 'sample.json'), 'utf8'));

const decode = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
const text = (s) => decode(s.replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ').trim();

const STATUS_LABEL = { ok: '정상', watch: '관찰', warn: '주의', action: '조치 필요', crit: '긴급' };

// sample.json의 문자열 값을 모두 모은다(is_sample 같은 값과 로고 경로는 제외)
function strings(node, out = []) {
  if (typeof node === 'string') out.push(node);
  else if (Array.isArray(node)) node.forEach((n) => strings(n, out));
  else if (node && typeof node === 'object') {
    Object.entries(node).forEach(([k, v]) => {
      // 로고 경로와 제목용 기간은 본문에 글자로 나오지 않고, 상태 코드는 한글 배지 이름으로 바뀌어 나온다
      if (k === 'customer_logo' || k === 'period_label') return;
      if (k === 'status' && STATUS_LABEL[v]) { out.push(STATUS_LABEL[v]); return; }
      strings(v, out);
    });
  }
  return out;
}

describe('security-report-sample.html 미리 그려 넣은 본문', () => {
  const body = extractBody(html);

  test('표시 주석 사이에 본문이 들어 있다', () => {
    expect(BODY_RE.test(html)).toBe(true);
    expect(body).not.toBeNull();
    expect(text(body).length).toBeGreaterThan(3000);
    expect(body).toContain('월간 전산 유지보수 보고서');
  });

  test('sample.json의 모든 문자열 값이 정적 본문에 들어 있다(어긋나면 npm run build:report를 다시 실행)', () => {
    const plain = text(body);
    const missing = [];
    for (const value of strings(data)) {
      for (const part of value.split(/<br\s*\/?>/i)) {
        const t = text(part);
        if (t && !plain.includes(t)) missing.push(t);
      }
    }
    expect(missing).toEqual([]);
  });

  test('화면용 구조다: 인쇄용 쪽(.doc-leaf)이 없고 접힌 장 3개와 버튼이 있다', () => {
    expect(body).not.toContain('doc-leaf');
    expect((body.match(/class="doc-chap detail-sec"/g) || []).length).toBe(3);
    expect((body.match(/class="sec-toggle web-only" aria-expanded="false"/g) || []).length).toBe(3);
    expect(body).toContain('id="print-btn"');
  });

  test('스크립트가 꺼지면 접힌 장을 펼치고 버튼을 숨기는 noscript 스타일이 head에 있다', () => {
    const head = html.slice(0, html.indexOf('</head>'));
    expect(head).toMatch(/<noscript><style>[\s\S]*\.detail-sec \.sec-body \{ display: block !important; \}[\s\S]*\.sec-toggle, \.report-tools \{ display: none !important; \}[\s\S]*<\/style><\/noscript>/);
  });

  test('표 머리칸에 scope가 있다', () => {
    const theadCells = (body.match(/<thead>[\s\S]*?<\/thead>/g) || []).join('');
    const ths = theadCells.match(/<th\b[^>]*>/g) || [];
    expect(ths.length).toBeGreaterThan(20);
    ths.forEach((th) => expect(th).toContain('scope="col"'));
  });
});

describe('고객용 생성(buildStandaloneHtml)', () => {
  test('샘플의 미리 그린 본문이 섞여 들어가지 않는다', () => {
    const out = buildStandaloneHtml(data);
    expect(out).not.toContain('REPORT_HTML');
    expect(out).not.toContain('<noscript');
    expect(out).toMatch(/<main class="report-wrap" id="report"[^>]*><\/main>/);
  });
});
