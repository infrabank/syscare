#!/usr/bin/env node
// 공개 페이지 전체 쪽 화면 캡처(1440px, 390px).
//   npm run shots              전부
//   npm run shots -- index diagnosis   지정한 쪽만(.html 생략 가능)
// 결과: .impeccable/review/shots/<쪽>-<폭>.png (이 폴더는 .gitignore 대상)
const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer-core');
const { REPO_ROOT, SITE_ROOT, findChrome, serveDir } = require('./lib/common');

const PAGES = ['index', 'diagnosis', 'diagnosis_success', 'regular-checkup', 'system-check', 'privacy', 'security-report-sample', 'admin-bookings'];
const WIDTHS = [1440, 390];
const OUT = path.join(REPO_ROOT, '.impeccable', 'review', 'shots');

async function main() {
  const want = process.argv.slice(2).map((a) => a.replace(/\.html$/, ''));
  const unknown = want.filter((n) => !PAGES.includes(n));
  if (unknown.length) throw new Error(`알 수 없는 쪽: ${unknown.join(', ')}\n쪽 이름: ${PAGES.join(', ')}`);
  const targets = want.length ? want : PAGES;

  fs.mkdirSync(OUT, { recursive: true });
  const server = await serveDir(SITE_ROOT);
  const browser = await puppeteer.launch({ executablePath: findChrome(), headless: true });
  try {
    for (const name of targets) {
      for (const width of WIDTHS) {
        const page = await browser.newPage();
        await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
        await page.setViewport({ width, height: 900, deviceScaleFactor: 1 });
        await page.goto(`${server.origin}/${name}.html`, { waitUntil: 'networkidle0', timeout: 60000 });
        await page.evaluate(() => document.fonts.ready);
        const file = path.join(OUT, `${name}-${width}.png`);
        // 지연 로딩 그림은 화면에 들어와야 받아지므로, 찍기 전에 모두 바로 받게 하고 끝날 때까지 기다린다
        await page.evaluate(async () => {
            const imgs = [...document.images];
            imgs.forEach((img) => { img.loading = 'eager'; });
            await Promise.all(imgs.map((img) => img.decode().catch(() => null)));
        });
        await page.screenshot({ path: file, fullPage: true });
        await page.close();
        console.log(path.relative(REPO_ROOT, file));
      }
    }
  } finally {
    await browser.close();
    await server.close();
  }
}

main().catch((e) => { console.error('오류: ' + e.message); process.exit(1); });
