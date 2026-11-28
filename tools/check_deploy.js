#!/usr/bin/env node
// 운영 사이트(https://syscare.co.kr)가 커밋된 HEAD의 파일과 같은지 비교한다.
//   npm run check:deploy                  한 번 비교
//   npm run check:deploy -- --wait 300    같으면 바로 끝, 다르면 15초 간격으로 최대 300초 재시도
// 줄바꿈 차이(CRLF/LF)는 같다고 본다. 다른 파일이 있으면 종료 코드 1.
const { execFileSync } = require('child_process');
const { REPO_ROOT } = require('./lib/common');

const ORIGIN = 'https://syscare.co.kr';
const PAGES = ['index', 'diagnosis', 'diagnosis_success', 'regular-checkup', 'system-check', 'privacy', 'security-report-sample', 'admin-bookings'];
const INTERVAL_MS = 15000;
// 일반 브라우저 형태의 User-Agent만 쓴다.
const HEADERS = { 'User-Agent': 'Mozilla/5.0 (compatible; Chrome/120.0 Safari/537.36)', 'Cache-Control': 'no-cache' };

const git = (args) => execFileSync('git', args, { cwd: REPO_ROOT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
const norm = (s) => s.replace(/\r\n/g, '\n');

// Netlify는 HTML을 내려 줄 때 속성 따옴표를 홑따옴표로 바꾸고 링크를 깔끔한 주소로 고쳐 쓴다
// (index.html#scope -> /#scope, diagnosis.html -> /diagnosis). 비교 전에 두 쪽 모두 같은 꼴로 맞춘다.
function normLink(v) {
  return v.replace(/^\//, '').replace(/\.html(?=[#?]|$)/, '').replace(/^index(?=[#?]|$)/, '');
}
function normHtml(s) {
  const tagRe = /<([a-zA-Z][\w-]*)((?:\s+[^\s=>\/]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?)*)\s*(\/?)>/g;
  return norm(s).replace(tagRe, (m, tag, attrs, slash) => {
    const list = [];
    attrs.replace(/([^\s=>\/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g, (mm, k, a, b, c) => {
      let v = a !== undefined ? a : b !== undefined ? b : c;
      if (v !== undefined && /^(href|action)$/i.test(k) && !/^(https?:|tel:|mailto:|data:)/.test(v)) v = normLink(v);
      list.push(k.toLowerCase() + (v === undefined ? '' : '="' + v + '"'));
    });
    return '<' + tag.toLowerCase() + (list.length ? ' ' + list.sort().join(' ') : '') + slash + '>';
  });
}

// HEAD의 syscare_v0.1 아래 css/js 파일 + 공개 페이지
function targets() {
  const tree = git(['ls-tree', '-r', '--name-only', 'HEAD', 'syscare_v0.1/css', 'syscare_v0.1/js']).split('\n').filter(Boolean);
  const assets = tree.filter((f) => /\.(css|js)$/.test(f)).map((f) => f.replace('syscare_v0.1/', ''));
  return [...PAGES.map((p) => p + '.html'), ...assets];
}

async function compareOne(rel) {
  let local;
  try { local = git(['show', 'HEAD:syscare_v0.1/' + rel]); }
  catch (e) { return { rel, status: '-', result: 'HEAD에 없음' }; }
  const url = ORIGIN + '/' + (rel === 'index.html' ? '' : rel);
  try {
    const res = await fetch(url, { headers: HEADERS, redirect: 'follow' });
    if (!res.ok) return { rel, status: res.status, result: '응답 오류' };
    const remote = await res.text();
    const same = rel.endsWith('.html') ? normHtml(remote) === normHtml(local) : norm(remote) === norm(local);
    return { rel, status: res.status, result: same ? '같음' : '다름' };
  } catch (e) {
    return { rel, status: '-', result: '요청 실패: ' + (e.cause && e.cause.code || e.message) };
  }
}

async function runOnce() {
  const rows = [];
  for (const rel of targets()) rows.push(await compareOne(rel));
  return rows;
}

function printTable(rows) {
  const w = Math.max(...rows.map((r) => r.rel.length), 4);
  console.log(`${'파일'.padEnd(w - 1)}  응답  결과`);
  for (const r of rows) console.log(`${r.rel.padEnd(w)}  ${String(r.status).padEnd(4)}  ${r.result}`);
  const bad = rows.filter((r) => r.result !== '같음' && r.result !== 'HEAD에 없음');
  console.log(`\n총 ${rows.length}개, 같음 ${rows.filter((r) => r.result === '같음').length}, 문제 ${bad.length}`);
  return bad.length === 0;
}

async function main() {
  const i = process.argv.indexOf('--wait');
  const waitSec = i > -1 ? Number(process.argv[i + 1]) : 0;
  if (i > -1 && !(waitSec > 0)) throw new Error('--wait 뒤에 초 단위 숫자를 주십시오.');
  const head = git(['rev-parse', '--short', 'HEAD']).trim();
  console.log(`비교 기준: 로컬 HEAD ${head} / 대상 ${ORIGIN}\n`);
  const deadline = Date.now() + waitSec * 1000;
  for (;;) {
    const ok = printTable(await runOnce());
    if (ok) return;
    if (Date.now() + INTERVAL_MS > deadline) process.exit(1);
    console.log(`\n${INTERVAL_MS / 1000}초 뒤 다시 확인합니다...\n`);
    await new Promise((r) => setTimeout(r, INTERVAL_MS));
  }
}

main().catch((e) => { console.error('오류: ' + e.message); process.exit(1); });
