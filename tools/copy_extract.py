# 공개 페이지의 화면 문구를 교정 도구(polish-docs)에 넣을 Markdown으로 뽑고, 교정 결과를 HTML에 되돌려 넣는다.
# 사용(저장소 루트에서):
#   python tools/copy_extract.py extract            문구를 .impeccable/review/polish/<쪽>.md 로 뽑는다
#   python tools/copy_extract.py apply [--dry-run]  같은 폴더의 <쪽>.polished.md 를 읽어 바뀐 문장을 HTML에 반영한다
# 뽑지 않는 것: 헤더와 푸터, 버튼과 링크 버튼, 입력칸 선택지, 개인정보 동의와 고지, 스크립트가 그리는 문구,
#               랜딩 첫 문장(h1), 전화번호나 이메일이 든 문장, 한글이 없거나 6자 미만인 낱말.
# 반영하지 않는 교정: "A · B · C" 형태의 가운뎃점 나열을 쉼표로 바꾸는 것(점검표의 표기 방식).
import io
import re
import sys
from html.parser import HTMLParser
from pathlib import Path

SITE = Path('syscare_v0.1')
OUT = Path('.impeccable/review/polish')
PAGES = ['index', 'diagnosis', 'diagnosis_success', 'regular-checkup', 'system-check', 'security-report-sample']
SKIP_TAGS = {'script', 'style', 'svg', 'button', 'select', 'option', 'template', 'noscript', 'header', 'footer', 'nav', 'h1'}
SKIP_CLASSES = {'btn', 'consent', 'consent-part', 'consent-more', 'seal', 'excerpt', 'map', 'mobile-cta-bar', 'error', 'sample-banner'}
VOID = {'br', 'img', 'input', 'meta', 'link', 'hr', 'source', 'path', 'rect', 'circle'}
HANGUL = re.compile(r'[가-힣]')
CONTACT = re.compile(r'\d{2,3}-\d{3,4}-\d{4}|@[A-Za-z0-9.-]+\.[a-z]{2,}')


class Collector(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=False)
        self.stack = []      # (tag, skip)
        self.texts = []

    def handle_starttag(self, tag, attrs):
        if tag in VOID:
            return
        cls = set((dict(attrs).get('class') or '').split())
        skip = tag in SKIP_TAGS or bool(cls & SKIP_CLASSES) or bool(self.stack and self.stack[-1][1])
        self.stack.append((tag, skip))

    def handle_endtag(self, tag):
        for i in range(len(self.stack) - 1, -1, -1):
            if self.stack[i][0] == tag:
                del self.stack[i:]
                break

    def handle_data(self, data):
        if not self.stack or self.stack[-1][1]:
            return
        if not any(t == 'body' for t, _ in self.stack):
            return
        text = data.strip()
        if len(text) >= 6 and HANGUL.search(text) and not CONTACT.search(text) and '${' not in text:
            self.texts.append(text)


def collect(page):
    html = io.open(SITE / (page + '.html'), encoding='utf-8', newline='').read()
    c = Collector()
    c.feed(html)
    seen, out = set(), []
    for t in c.texts:
        if t not in seen:
            seen.add(t)
            out.append(t)
    return html, out


def extract():
    OUT.mkdir(parents=True, exist_ok=True)
    for page in PAGES:
        _, texts = collect(page)
        lines = ['# %s 화면 문구' % page, '', '아래는 웹 페이지에 보이는 문장 목록이다. 번호와 줄 구성을 유지한다.', '']
        lines += ['%d. %s' % (i + 1, t) for i, t in enumerate(texts)]
        io.open(OUT / (page + '.md'), 'w', encoding='utf-8', newline='\n').write('\n'.join(lines) + '\n')
        print(page, len(texts))


def parse_numbered(path):
    items = {}
    for line in io.open(path, encoding='utf-8').read().splitlines():
        m = re.match(r'\s*(\d+)\.\s+(.*\S)\s*$', line)
        if m:
            items[int(m.group(1))] = m.group(2)
    return items


def apply(dry):
    total = 0
    for page in PAGES:
        src, dst = OUT / (page + '.md'), OUT / (page + '.polished.md')
        if not dst.exists():
            print(page, ': 교정본 없음')
            continue
        html, _ = collect(page)
        before, after = parse_numbered(src), parse_numbered(dst)
        missing = sorted(set(before) - set(after))
        changed = [(before[n], after[n]) for n in sorted(before) if n in after and after[n] != before[n]]
        # 가운뎃점으로 낱말을 늘어놓은 줄("A · B · C")은 점검표의 표기 방식이라 쉼표로 바꾸는 교정은 반영하지 않는다
        changed = [(o, n) for o, n in changed if not (' · ' in o and o.replace(' · ', ', ') == n)]
        applied = 0
        for old, new in changed:
            if html.count('>' + old + '<') + html.count(old) == 0:
                continue
            print('  [%s]\n    - %s\n    + %s' % (page, old, new))
            if not dry:
                html = html.replace(old, new)
            applied += 1
        if not dry and applied:
            io.open(SITE / (page + '.html'), 'w', encoding='utf-8', newline='').write(html)
        total += applied
        print(page, ': 바뀐 문장 %d, 교정본에서 빠진 번호 %s' % (applied, missing or '없음'))
    print('합계', total)


if __name__ == '__main__':
    cmd = sys.argv[1] if len(sys.argv) > 1 else ''
    if cmd == 'extract':
        extract()
    elif cmd == 'apply':
        apply('--dry-run' in sys.argv)
    else:
        print(__doc__ or 'extract | apply [--dry-run]')
