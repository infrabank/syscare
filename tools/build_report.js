#!/usr/bin/env node
// 월간 보고서 생성기.
//   npm run report -- --data <json> --out <폴더>   실제 고객용 report.html + report.pdf 생성
// 샘플 페이지(security-report-sample.html)는 템플릿이며, 페이지 안의 REPORT_DATA는
// 표시 주석 두 줄 사이에 이 생성기가 써넣는다(injectData). 샘플 PDF는 build_report_pdf.js가 만든다.
const fs = require('fs');
const path = require('path');
const { REPO_ROOT, SITE_ROOT, findChrome, countPdfPages } = require('./lib/common');

const TEMPLATE = path.join(SITE_ROOT, 'security-report-sample.html');
// 줄바꿈이 CRLF인 작업 사본에서도 표시 주석을 찾도록 캐리지 리턴을 허용한다
const MARK_BEGIN = /^([ \t]*)\/\/ REPORT_DATA:BEGIN.*\r?\n[\s\S]*?^[ \t]*\/\/ REPORT_DATA:END/m;
// <main id="report"> 안에 미리 그려 넣는 화면용 본문의 표시 구간(스크립트가 꺼진 환경과 검색엔진용)
const BODY_RE = /<!-- REPORT_HTML:BEGIN[^>]*-->[\s\S]*?<!-- REPORT_HTML:END -->/;
const BODY_BEGIN = '<!-- REPORT_HTML:BEGIN (화면용으로 그려진 본문입니다. 스크립트가 꺼진 환경과 검색엔진을 위한 것이며 npm run build:report가 다시 씁니다. 직접 고치지 않습니다) -->';
// status가 배지(ok/watch/warn/action/crit)로 그려지는 목록
const BADGE_ROWS = ['overall', 'servers', 'network', 'security', 'backup_jobs'];
const STATUS_KEYS = ['ok', 'watch', 'warn', 'action', 'crit'];

// 필수 항목 정의: 배열 이름 -> 각 행의 필수 키, allowEmpty는 빈 배열 허용
const SCHEMA = {
  meta: ['customer', 'report_period', 'period_label', 'report_number', 'author', 'issue_date',
    'document_class', 'document_version', 'inspection_basis', 'is_sample'],
  overall: { keys: ['area', 'status', 'note'] },
  highlights: { text: true },
  risks: { keys: ['severity', 'subject', 'impact', 'recommendation'] },
  decisions: { keys: ['subject', 'due_date', 'options'] },
  activity_summary: { keys: ['category', 'count', 'done', 'open', 'note'] },
  tickets: { keys: ['date', 'target', 'subject', 'cause', 'action', 'status'], allowEmpty: true },
  assets: { keys: ['type', 'count', 'inspected', 'note'] },
  asset_changes: { keys: ['item', 'before', 'after', 'reason'], allowEmpty: true },
  servers: { keys: ['host', 'status', 'cpu', 'mem', 'disk', 'note'] },
  network: { keys: ['item', 'status', 'result', 'action'] },
  security: { keys: ['item', 'status', 'result'] },
  backup_jobs: { keys: ['job', 'target', 'schedule', 'success', 'failure', 'last_success', 'status'] },
  backup_failures: { keys: ['when', 'job', 'cause', 'retry', 'result', 'prevention'], allowEmpty: true },
  restore_tests: { keys: ['date', 'target', 'type', 'goal', 'actual', 'result'] },
  restore_verdict: { text: true },
  lifecycle: { keys: ['item', 'target', 'due', 'impact', 'when', 'plan'], allowEmpty: true },
  open_items: { keys: ['id', 'subject', 'severity', 'owner', 'due_date', 'status', 'blocker'], allowEmpty: true },
  next_plans: { text: true },
  confirmations: { keys: ['item', 'options'] },
};

// 빠졌거나 형식이 틀린 항목의 경로 목록을 돌려준다(빈 배열이면 통과).
function validateData(data) {
  const problems = [];
  const blank = (v) => v === undefined || v === null || v === '';
  if (!data || typeof data !== 'object') return ['(최상위) JSON 객체가 아닙니다'];
  for (const [name, spec] of Object.entries(SCHEMA)) {
    const value = data[name];
    if (name === 'meta') {
      if (!value || typeof value !== 'object') { problems.push('meta'); continue; }
      for (const k of spec) {
        if (k === 'is_sample') { if (typeof value[k] !== 'boolean') problems.push('meta.is_sample (true 또는 false)'); }
        else if (blank(value[k])) problems.push('meta.' + k);
      }
      continue;
    }
    if (!Array.isArray(value)) { problems.push(name + ' (배열)'); continue; }
    if (!value.length && !spec.allowEmpty) { problems.push(name + ' (비어 있음)'); continue; }
    value.forEach((row, i) => {
      if (spec.text) {
        if (typeof row !== 'string' || !row) problems.push(`${name}[${i}] (문자열)`);
        return;
      }
      for (const k of spec.keys) {
        if (!row || blank(row[k])) problems.push(`${name}[${i}].${k}`);
      }
      if (row && BADGE_ROWS.includes(name) && !STATUS_KEYS.includes(row.status)) {
        problems.push(`${name}[${i}].status (${STATUS_KEYS.join(', ')} 중 하나)`);
      }
    });
  }
  return problems;
}

// 템플릿 HTML의 REPORT_DATA 표시 구간을 data로 바꾼다.
function injectData(html, data) {
  if (!MARK_BEGIN.test(html)) throw new Error('템플릿에서 REPORT_DATA:BEGIN/END 표시 주석을 찾지 못했습니다.');
  const json = JSON.stringify(data, null, 4).replace(/<\/(script)/gi, '<\\/$1').replace(/<!--/g, '<\\!--');
  return html.replace(MARK_BEGIN, (m, indent) => {
    const body = json.split('\n').map((l, i) => (i ? indent + l : l)).join('\n');
    return `${indent}// REPORT_DATA:BEGIN (tools/report_data/sample.json에서 생성됩니다. 직접 고치지 말고 npm run build:report로 다시 씁니다)\n` +
      `${indent}const REPORT_DATA = ${body};\n${indent}// REPORT_DATA:END`;
  });
}

// 화면용으로 그려진 본문(main#report의 innerHTML)을 표시 구간에 써넣는다.
function injectBody(html, body) {
  if (!BODY_RE.test(html)) throw new Error('템플릿에서 REPORT_HTML:BEGIN/END 표시 주석을 찾지 못했습니다.');
  return html.replace(BODY_RE, () => `${BODY_BEGIN}${body}<!-- REPORT_HTML:END -->`);
}

// 표시 구간에 들어 있는 본문을 꺼낸다(없으면 null).
function extractBody(html) {
  const m = html.match(/<!-- REPORT_HTML:BEGIN[^>]*-->([\s\S]*?)<!-- REPORT_HTML:END -->/);
  return m ? m[1] : null;
}

// Chrome으로 url을 열어 스크립트가 그린 화면용 본문(main#report의 innerHTML)을 가져온다.
async function captureBody(url) {
  const puppeteer = require('puppeteer-core');
  const browser = await puppeteer.launch({ executablePath: findChrome(), headless: true });
  try {
    const page = await browser.newPage();
    await page.goto(url, { waitUntil: 'networkidle0' });
    await page.evaluate(() => document.fonts.ready);
    return await page.evaluate(() => document.getElementById('report').innerHTML);
  } finally {
    await browser.close();
  }
}

const escHtml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function stripOnce(html, re, label) {
  if (!re.test(html)) throw new Error(`템플릿 구조가 바뀌었습니다: ${label}을(를) 찾지 못했습니다.`);
  return html.replace(re, '');
}

// 용지만 있는 단일 HTML(CSS 인라인, 글꼴은 CDN 링크)을 만든다.
function buildStandaloneHtml(data) {
  // 작업 사본의 줄바꿈이 CRLF여도 아래 가공이 같게 동작하도록 LF로 맞춘다
  let html = fs.readFileSync(TEMPLATE, 'utf8').split('\r\n').join('\n');
  html = injectData(html, data);
  // 샘플의 미리 그려 둔 본문은 비운다(고객용은 스크립트가 데이터로 그린다)
  html = injectBody(html, '').replace(BODY_RE, '');
  // 웹 전용 영역 제거: 헤더, 샘플 고지, noscript, 상담 칸, 푸터
  html = stripOnce(html, /[ \t]*<!-- 웹 전용 헤더 -->[\s\S]*?(?=[ \t]*<main )/, '웹 전용 헤더와 샘플 고지');
  html = stripOnce(html, /[ \t]*<noscript>[\s\S]*?<\/noscript>\n/, 'noscript');
  html = html.replace(/[ \t]*<noscript>[\s\S]*?<\/noscript>\n/g, ''); // head의 스타일용과 본문 안내 두 곳
  html = stripOnce(html, /[ \t]*<!-- 웹 전용 마지막 칸 -->[\s\S]*?<\/footer>\n/, '상담 칸과 푸터');
  // CSS 인라인
  html = html.replace(/[ \t]*<link rel="stylesheet" href="(css\/[^"]+)">\n?/g, (m, href) => {
    const css = fs.readFileSync(path.join(SITE_ROOT, href), 'utf8');
    return `    <style>\n${css}\n    </style>\n`;
  });
  // 사이트용 메타 정리: 샘플 설명, canonical 제거, 색인 차단, 제목 교체
  html = stripOnce(html, /[ \t]*<meta name="description"[^>]*>\n/, 'meta description');
  html = stripOnce(html, /[ \t]*<!-- SEO: Canonical URL -->\n[ \t]*<link rel="canonical"[^>]*>\n/, 'canonical');
  const m = data.meta;
  html = html.replace(/<title>[\s\S]*?<\/title>/,
    `<title>${escHtml(m.customer)} 월간 전산 유지보수 보고서 ${escHtml(m.period_label)}</title>\n    <meta name="robots" content="noindex, nofollow">`);
  // 렌더 스크립트에 용지 전용임을 알린다
  html = html.replace(/(\s*)<script>\n(\s*\/\* =+\n\s*보고서 데이터 모델)/, '$1<script>window.REPORT_STANDALONE = true;</script>$1<script>\n$2');
  if (!html.includes('REPORT_STANDALONE = true')) throw new Error('템플릿 구조가 바뀌었습니다: 렌더 스크립트를 찾지 못했습니다.');
  return html;
}

function isInsideRepo(p) {
  // 존재하는 가장 가까운 상위 폴더의 실제 경로(심볼릭 링크 해석)로 비교한다.
  let cur = path.resolve(p);
  const rest = [];
  while (!fs.existsSync(cur)) { rest.unshift(path.basename(cur)); const up = path.dirname(cur); if (up === cur) break; cur = up; }
  const real = path.join(fs.realpathSync(cur), ...rest);
  const rel = path.relative(fs.realpathSync(REPO_ROOT), real);
  return rel === '' || (!rel.startsWith('..') && !path.isAbsolute(rel));
}

async function renderPdf(htmlFile, pdfFile) {
  const puppeteer = require('puppeteer-core');
  const browser = await puppeteer.launch({ executablePath: findChrome(), headless: true });
  try {
    const page = await browser.newPage();
    await page.goto('file:///' + path.resolve(htmlFile).replace(/\\/g, '/').replace(/^\//, ''), { waitUntil: 'networkidle0' });
    await page.evaluate(() => document.fonts.ready);
    const leaves = await page.evaluate(() => window.preparePrint());
    await page.pdf({ path: pdfFile, format: 'A4', printBackground: true, preferCSSPageSize: true, displayHeaderFooter: false });
    return leaves;
  } finally {
    await browser.close();
  }
}

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--data') args.data = argv[++i];
    else if (argv[i] === '--out') args.out = argv[++i];
    else if (argv[i] === '--help' || argv[i] === '-h') args.help = true;
    else throw new Error('알 수 없는 인자: ' + argv[i]);
  }
  return args;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help || !args.data || !args.out) {
    console.log('사용: npm run report -- --data <json> --out <폴더>\n항목 설명: tools/report_data/README.md');
    process.exit(args.help ? 0 : 1);
  }
  if (!fs.existsSync(args.data)) throw new Error('데이터 파일이 없습니다: ' + args.data);
  let data;
  try { data = JSON.parse(fs.readFileSync(args.data, 'utf8').replace(/^﻿/, '')); }
  catch (e) { throw new Error('JSON을 읽지 못했습니다: ' + e.message); }

  const problems = validateData(data);
  if (problems.length) {
    console.error('보고서 데이터에서 빠졌거나 잘못된 항목:\n  ' + problems.join('\n  '));
    console.error('항목 설명: tools/report_data/README.md');
    process.exit(1);
  }

  if (data.meta.is_sample === false && (isInsideRepo(args.data) || isInsideRepo(args.out))) {
    console.error('거부: 이 저장소는 공개 저장소입니다. 실제 고객 데이터(is_sample=false)와 결과물은 저장소 밖 경로에만 두십시오.\n' +
      `  --data ${path.resolve(args.data)}\n  --out  ${path.resolve(args.out)}`);
    process.exit(1);
  }

  // 고객사 로고(meta.customer_logo)가 파일 경로이면 결과가 단일 파일이 되도록 data URI로 바꿔 넣는다.
  // 경로는 데이터 파일이 있는 폴더를 기준으로 푼다. 없으면 표지에 상호가 글자로 찍힌다.
  const logo = data.meta.customer_logo;
  if (logo && !/^data:/.test(logo)) {
    const logoFile = path.resolve(path.dirname(args.data), logo);
    const types = { '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.gif': 'image/gif' };
    const type = types[path.extname(logoFile).toLowerCase()];
    if (!fs.existsSync(logoFile)) throw new Error('고객사 로고 파일이 없습니다: ' + logoFile);
    if (!type) throw new Error('고객사 로고는 png, jpg, svg, webp, gif 파일이어야 합니다: ' + logoFile);
    data.meta.customer_logo = `data:${type};base64,` + fs.readFileSync(logoFile).toString('base64');
  }

  fs.mkdirSync(args.out, { recursive: true });
  const htmlFile = path.join(args.out, 'report.html');
  const pdfFile = path.join(args.out, 'report.pdf');
  fs.writeFileSync(htmlFile, buildStandaloneHtml(data));
  const leaves = await renderPdf(htmlFile, pdfFile);
  const pages = countPdfPages(pdfFile);
  console.log(`생성: ${htmlFile}\n생성: ${pdfFile} (${pages}쪽)`);
  if (pages !== leaves) {
    console.warn(`경고: PDF가 ${pages}쪽인데 장은 ${leaves}개입니다. 어떤 장이 한 쪽을 넘쳐 쪽 번호가 어긋났을 수 있으니 PDF를 확인하고 해당 장의 내용을 줄이십시오.`);
  }
}

if (require.main === module) {
  main().catch((e) => { console.error('오류: ' + e.message); process.exit(1); });
}

module.exports = { validateData, injectData, injectBody, extractBody, captureBody, BODY_RE, buildStandaloneHtml, renderPdf, isInsideRepo, TEMPLATE };
