#!/usr/bin/env node
// 운영 사이트를 실제 브라우저로 열어 동작을 확인한다.
//   npm run check:live
// 응답 헤더(보안 헤더 유무), 콘솔 오류와 Content-Security-Policy 위반, 인라인 스크립트가 실제로 실행됐는지를 본다.
// _headers의 CSP는 인라인 스크립트 해시에 의존하므로, 호스팅이 HTML을 조금이라도 바꾸면 스크립트가 막힌다.
// 배포 뒤에 이 검사를 돌려 그런 일이 없는지 확인한다. 상담 신청서는 전송하지 않는다.
const puppeteer = require('puppeteer-core');
const { findChrome } = require('./lib/common');

const ORIGIN = process.env.SITE_ORIGIN || 'https://syscare.co.kr';
const PAGES = ['index', 'diagnosis', 'diagnosis_success', 'regular-checkup', 'system-check', 'privacy', 'security-report-sample', 'admin-bookings'];
// 페이지마다 "스크립트가 돌았다"는 증거
const PROBES = {
  'diagnosis': () => !!document.getElementById('diagnosisForm') && document.getElementById('diagnosisForm').noValidate === true,
  'security-report-sample': () => typeof window.preparePrint === 'function',
  'system-check': () => /\/ 10 완료/.test((document.getElementById('progressText') || {}).textContent || ''),
  'index': () => document.querySelectorAll('.checks.is-armed').length > 0,
};

(async () => {
  const browser = await puppeteer.launch({ executablePath: findChrome(), headless: true });
  let problems = 0;
  try {
    for (const name of PAGES) {
      const page = await browser.newPage();
      const errors = [];
      page.on('console', (msg) => { if (msg.type() === 'error') errors.push(msg.text().slice(0, 160)); });
      page.on('pageerror', (err) => errors.push('pageerror: ' + String(err.message).slice(0, 160)));
      const response = await page.goto(`${ORIGIN}/${name}.html`, { waitUntil: 'networkidle0', timeout: 60000 });
      const headers = response.headers();
      const missing = ['content-security-policy', 'x-content-type-options', 'referrer-policy', 'x-frame-options'].filter((h) => !headers[h]);
      const probe = PROBES[name] ? await page.evaluate(PROBES[name]) : null;
      const bad = errors.length > 0 || missing.length > 0 || probe === false;
      if (bad) problems += 1;
      console.log(`${bad ? '문제' : '정상'}  ${name}  status=${response.status()}` +
        (missing.length ? `  빠진 헤더: ${missing.join(', ')}` : '') +
        (probe === null ? '' : `  스크립트 실행: ${probe ? '확인' : '안 됨'}`));
      errors.forEach((e) => console.log('      ' + e));
      await page.close();
    }
  } finally {
    await browser.close();
  }
  console.log(problems ? `\n문제가 있는 페이지 ${problems}개` : '\n모든 페이지 정상');
  process.exit(problems ? 1 : 0);
})().catch((e) => { console.error('오류: ' + e.message); process.exit(2); });
