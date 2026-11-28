#!/usr/bin/env node
// 샘플 보고서 PDF 빌드.
//   npm run build:report
// 1) tools/report_data/sample.json을 security-report-sample.html에 써넣고
// 2) syscare_v0.1을 임시 포트로 제공해 Chrome으로 PDF(A4 9쪽)를 만든다.
// 랜딩의 쪽 그림(images/report-*.webp)은 npm 스크립트가 이어서 tools/report_pages.py로 다시 만든다.
const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer-core');
const { SITE_ROOT, REPO_ROOT, findChrome, serveDir, countPdfPages, tmpDir } = require('./lib/common');
const { injectData, validateData, TEMPLATE } = require('./build_report');

const EXPECTED_PAGES = 9;
const OUT_PDF = path.join(SITE_ROOT, 'files', 'syscare-monthly-report-sample.pdf');

async function main() {
  const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'report_data', 'sample.json'), 'utf8'));
  const problems = validateData(data);
  if (problems.length) throw new Error('sample.json에서 빠졌거나 잘못된 항목: ' + problems.join(', '));
  if (data.meta.is_sample !== true) throw new Error('sample.json의 meta.is_sample은 true여야 합니다.');

  // 샘플 페이지에 데이터를 다시 써넣는다(바뀐 경우에만 저장)
  const before = fs.readFileSync(TEMPLATE, 'utf8');
  const after = injectData(before, data);
  if (after !== before) {
    fs.writeFileSync(TEMPLATE, after);
    console.log('security-report-sample.html의 REPORT_DATA를 갱신했습니다.');
  }

  const dir = tmpDir('syscare-pdf-');
  const tmpPdf = path.join(dir, 'sample.pdf');
  const server = await serveDir(SITE_ROOT);
  const browser = await puppeteer.launch({ executablePath: findChrome(), headless: true });
  try {
    const page = await browser.newPage();
    await page.goto(server.origin + '/security-report-sample.html', { waitUntil: 'networkidle0' });
    await page.evaluate(() => document.fonts.ready);
    await page.pdf({ path: tmpPdf, format: 'A4', printBackground: true, preferCSSPageSize: true, displayHeaderFooter: false });
  } finally {
    await browser.close();
    await server.close();
  }

  const pages = countPdfPages(tmpPdf);
  if (pages !== EXPECTED_PAGES) {
    throw new Error(`PDF가 ${pages}쪽입니다(기대 ${EXPECTED_PAGES}쪽). 장 하나가 한 쪽을 넘쳤는지 확인하십시오. 기존 PDF는 바꾸지 않았습니다.`);
  }
  fs.copyFileSync(tmpPdf, OUT_PDF);
  fs.rmSync(dir, { recursive: true, force: true });
  console.log(`생성: ${path.relative(REPO_ROOT, OUT_PDF)} (${pages}쪽)`);
}

main().catch((e) => { console.error('오류: ' + e.message); process.exit(1); });
