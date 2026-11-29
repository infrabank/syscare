#!/usr/bin/env node
// 샘플 보고서 PDF 빌드.
//   npm run build:report
// 1) tools/report_data/sample.json을 security-report-sample.html에 써넣고
// 2) syscare_v0.1을 임시 포트로 제공해 Chrome으로 PDF를 만든다(쪽 수는 페이지의 쪽 묶음 수와 같아야 한다).
// 랜딩의 쪽 그림(images/report-*.webp)은 npm 스크립트가 이어서 tools/report_pages.py로 다시 만든다.
const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer-core');
const { SITE_ROOT, REPO_ROOT, findChrome, serveDir, countPdfPages, tmpDir } = require('./lib/common');
const { injectData, injectBody, captureBody, validateData, TEMPLATE } = require('./build_report');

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
  // 화면용으로 그려진 본문을 <main id="report"> 안에 미리 써넣는다(스크립트가 꺼진 환경과 검색엔진용).
  // 스크립트는 열릴 때 같은 본문을 다시 그리므로, 미리 쓴 본문이 낡았어도 화면은 맞지만 정적 본문은 매번 이 단계에서 새로 쓴다.
  const rendered = await captureBody(server.origin + '/security-report-sample.html');
  const withBody = injectBody(fs.readFileSync(TEMPLATE, 'utf8'), rendered);
  if (withBody !== fs.readFileSync(TEMPLATE, 'utf8')) {
    fs.writeFileSync(TEMPLATE, withBody);
    console.log('security-report-sample.html의 미리 그린 본문을 갱신했습니다.');
  }
  let expected = 0;
  const browser = await puppeteer.launch({ executablePath: findChrome(), headless: true });
  try {
    const page = await browser.newPage();
    await page.goto(server.origin + '/security-report-sample.html', { waitUntil: 'networkidle0' });
    await page.evaluate(() => document.fonts.ready);
    expected = await page.evaluate(() => window.preparePrint());
    await page.pdf({ path: tmpPdf, format: 'A4', printBackground: true, preferCSSPageSize: true, displayHeaderFooter: false });
  } finally {
    await browser.close();
    await server.close();
  }

  const pages = countPdfPages(tmpPdf);
  if (pages !== expected) {
    throw new Error(`PDF가 ${pages}쪽입니다(스크립트가 나눈 쪽은 ${expected}개). 쪽을 채우는 계산과 실제 인쇄 결과가 어긋났습니다. 기존 PDF는 바꾸지 않았습니다.`);
  }
  fs.copyFileSync(tmpPdf, OUT_PDF);
  fs.rmSync(dir, { recursive: true, force: true });
  console.log(`생성: ${path.relative(REPO_ROOT, OUT_PDF)} (${pages}쪽)`);
}

main().catch((e) => { console.error('오류: ' + e.message); process.exit(1); });
