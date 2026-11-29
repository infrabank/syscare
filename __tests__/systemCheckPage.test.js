const fs = require('fs');
const path = require('path');
const { assessmentProgress, QUESTION_NAMES } = require('../syscare_v0.1/js/system-check');

const siteRoot = path.join(__dirname, '..', 'syscare_v0.1');
const html = fs.readFileSync(path.join(siteRoot, 'system-check.html'), 'utf8');

describe('assessmentProgress', () => {
  const answer = (n) => Object.fromEntries(QUESTION_NAMES.slice(0, n).map((k) => [k, 'x']));

  test('counts only the 10 real questions', () => {
    expect(QUESTION_NAMES).toHaveLength(10);
    expect(assessmentProgress({}).total).toBe(10);
  });

  test('opens at 8 of 10 answers', () => {
    expect(assessmentProgress(answer(7))).toEqual({ total: 10, answered: 7, threshold: 8, remaining: 1, canSubmit: false });
    expect(assessmentProgress(answer(8)).canSubmit).toBe(true);
    expect(assessmentProgress(answer(10))).toEqual({ total: 10, answered: 10, threshold: 8, remaining: 0, canSubmit: true });
  });

  test('empty strings and empty arrays do not count', () => {
    const p = assessmentProgress({ employees: '', os: [], issues: ['none'], backup: 'daily' });
    expect(p.answered).toBe(2);
    expect(p.remaining).toBe(6);
  });

  test('ignores fields that are not questions', () => {
    const p = assessmentProgress({ company: 'a', phone: '1', email: 'e', name: 'n' });
    expect(p.answered).toBe(0);
  });
});

describe('system-check.html', () => {
  test('does not load Chart.js or any chart library', () => {
    expect(html).not.toMatch(/chart\.js|chart\.umd|<canvas/i);
  });

  test('has no contact information section', () => {
    expect(html).not.toMatch(/연락처 정보|name="(company|phone|email)"|type="tel"|type="email"/);
  });

  test('score dial is an inline SVG with an accessible label', () => {
    expect(html).toMatch(/<svg id="scoreDial"[^>]*role="img"[^>]*aria-label="점수 0점"/);
  });

  test('submit button is described by the remaining-count status', () => {
    expect(html).toMatch(/id="submitBtn"[^>]*aria-describedby="submitStatus"/);
    expect(html).toContain('id="submitStatus"');
  });
});
