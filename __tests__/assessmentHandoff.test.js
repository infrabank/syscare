const fs = require('fs');
const path = require('path');
const { calculateScore, buildAssessmentSummary } = require('../syscare_v0.1/js/system-check');

const siteRoot = path.join(__dirname, '..', 'syscare_v0.1');
const read = (name) => fs.readFileSync(path.join(siteRoot, name), 'utf8');

const answers = {
  employees: '11-50',
  os: ['windows', 'mac'],
  backup: 'manual',
  security: 'basic',
  issues: ['slow', 'data'],
  company: '테스트상사',
  phone: '010-0000-0000',
  email: 'a@example.com'
};
const now = new Date('2026-11-28T05:05:00Z');

describe('buildAssessmentSummary', () => {
  test('builds readable Korean text from answers and the calculated result', () => {
    const results = calculateScore(answers);
    const summary = buildAssessmentSummary(answers, results, now);

    expect(summary.score).toBe(results.score);
    expect(summary.riskLevel).toBe(results.riskLevel);
    expect(summary.answeredCount).toBe(5);
    expect(summary.text).toContain('[자가진단 결과]');
    expect(summary.text).toContain('진단 시각: 2026-11-28 14:05');
    expect(summary.text).toContain(`점수: ${results.score}점 / 100점`);
    expect(summary.text).toContain('위험 등급: 위험');
    expect(summary.text).toContain('- 직원 수: 11-50명');
    expect(summary.text).toContain('- 사용 중인 운영체제: Windows, macOS');
    expect(summary.text).toContain('- 백업 주기: 수동으로 가끔');
    expect(summary.text).toContain('- 현재 겪고 있는 문제: 시스템이 느려짐, 데이터 손실 우려');
    expect(summary.text).toContain('권고 사항');
    expect(summary.text).toContain('- 정기적인 자동 백업 시스템으로 업그레이드하세요.');
  });

  test('leaves out contact fields and unanswered items', () => {
    const summary = buildAssessmentSummary(answers, calculateScore(answers), now);
    expect(summary.text).not.toContain('테스트상사');
    expect(summary.text).not.toContain('010-0000-0000');
    expect(summary.text).not.toContain('a@example.com');
    expect(summary.text).not.toContain('업종');
  });

  test('accepts single values and strips the warning emoji', () => {
    const data = { backup: 'none', issues: 'slow' };
    const summary = buildAssessmentSummary(data, calculateScore(data), now);
    expect(summary.answeredCount).toBe(2);
    expect(summary.text).toContain('- 현재 겪고 있는 문제: 시스템이 느려짐');
    expect(summary.text).toContain('- 즉시 백업 시스템을 구축하세요. 데이터 손실 위험이 매우 높습니다.');
    expect(summary.text).not.toContain('⚠');
  });

  test('works with no sessionStorage or window (Node)', () => {
    expect(typeof sessionStorage).toBe('undefined');
    expect(() => buildAssessmentSummary({}, calculateScore({}), now)).not.toThrow();
  });
});

describe('assessment handoff notice', () => {
  test('both pages disclose the optional assessment result', () => {
    const phrase = '자가진단 결과(본인이 함께 보내기를 고른 경우)';
    expect(read('diagnosis.html')).toContain(phrase);
    expect(read('privacy.html')).toContain(phrase);
  });

  test('the form offers an unchecked, hidden-by-default checkbox', () => {
    const html = read('diagnosis.html');
    expect(html).toContain('자가진단 결과 함께 보내기');
    expect(html).toMatch(/id="attachPart"[^>]*hidden/);
    expect(html).toMatch(/<input type="checkbox" id="attachAssessment"(?![^>]*checked)[^>]*>/);
  });
});
