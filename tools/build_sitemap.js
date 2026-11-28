#!/usr/bin/env node
// sitemap.xml의 lastmod를 각 페이지 파일의 git 마지막 수정일로 갱신한다.
//   npm run build:sitemap
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { REPO_ROOT, SITE_ROOT } = require('./lib/common');

const SITEMAP = path.join(SITE_ROOT, 'sitemap.xml');
const ORIGIN = 'https://syscare.co.kr';

function lastModified(rel) {
  // 커밋된 마지막 수정일(작성자 날짜, 로컬 시간대 기준 YYYY-MM-DD)
  const out = execFileSync('git', ['log', '-1', '--format=%ad', '--date=format:%Y-%m-%d', '--', 'syscare_v0.1/' + rel], {
    cwd: REPO_ROOT, encoding: 'utf8',
  }).trim();
  return out || null;
}

let xml = fs.readFileSync(SITEMAP, 'utf8');
let changed = 0;
xml = xml.replace(/<loc>([^<]+)<\/loc>(\s*)<lastmod>([^<]+)<\/lastmod>/g, (m, loc, ws, old) => {
  const rel = loc.replace(ORIGIN, '').replace(/^\//, '') || 'index.html';
  if (!fs.existsSync(path.join(SITE_ROOT, rel))) { console.warn('파일 없음, 건너뜀: ' + loc); return m; }
  const date = lastModified(rel);
  if (!date || date === old) return m;
  changed++;
  console.log(`${rel}: ${old} -> ${date}`);
  return `<loc>${loc}</loc>${ws}<lastmod>${date}</lastmod>`;
});
fs.writeFileSync(SITEMAP, xml);
console.log(changed ? `lastmod ${changed}건 갱신` : '바뀐 lastmod 없음');
