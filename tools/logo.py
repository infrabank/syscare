# SYSCARE 로고(표식 + 직접 그린 글자)를 만들어 각 페이지와 images/ 에 써넣는다.
# 사용(저장소 루트에서): python tools/logo.py
# 글자는 글꼴이 아니라 선으로 그린 도형이다: 대문자 높이 24, 원호와 직선만 쓰고 끝은 자른 모양.
# SYS는 굵은 선, CARE는 가는 선. 고칠 때는 SVG를 손으로 고치지 않고 이 파일의 좌표를 고쳐 다시 실행한다.
import glob
import io
import re

HEAVY, LIGHT = 3.2, 2.0

# (폭, 경로) : 왼쪽 위가 (0,0), 기준선이 y=24
GLYPHS = {
    'S': (14.0, 'M11.85 2.8A5.6 5.6 0 1 0 7 11.2A6.4 6.4 0 1 1 1.46 20.8'),
    'Y': (17.0, 'M0 0L8.5 12.5L17 0M8.5 12.5V24'),
    'C': (20.5, 'M20.49 3.51A12 12 0 1 0 20.49 20.49'),
    'A': (21.0, 'M0 24L9.6 0H11.4L21 24M3.7 15.6H17.3'),
    'R': (15.5, 'M0 24V0H9A6.1 6.1 0 0 1 9 12.2H0M8 12.2L15.5 24'),
    'E': (13.0, 'M13 0H0V24H13M0 12H11.2'),
}
# 글자 사이 간격(앞 글자 뒤에 두는 값): 열린 모양과 비스듬한 획 사이는 좁힌다
WORD = [('S', 6.4), ('Y', 4.6), ('S', 9.5), ('C', 4.2), ('A', 5.6), ('R', 7.0), ('E', 0)]


def wordmark():
    x = HEAVY / 2
    heavy, light = [], []
    for i, (ch, gap) in enumerate(WORD):
        w, d = GLYPHS[ch]
        (heavy if i < 3 else light).append('<path transform="translate(%.2f 0)" d="%s"/>' % (x, d))
        x += w + gap
    width = x + LIGHT / 2
    body = ('<g stroke-width="%s">%s</g><g stroke-width="%s">%s</g>' % (HEAVY, ''.join(heavy), LIGHT, ''.join(light)))
    return width, body


W, BODY = wordmark()
VB = '0 -2 %.1f 28' % W
MARK = '<svg class="logo-mark" viewBox="0 0 28 28" aria-hidden="true" focusable="false"><rect x="3" y="5" width="20" height="20"/><path d="M8 14.5l5 5L25.5 4"/></svg>'
WORD_SVG = '<svg class="logo-word" viewBox="%s" aria-hidden="true" focusable="false">%s</svg>' % (VB, BODY)
LOGO = MARK + WORD_SVG


def read(p):
    return io.open(p, encoding='utf-8', newline='').read()


def write(p, s):
    io.open(p, 'w', encoding='utf-8', newline='').write(s)


count = 0
for p in glob.glob('syscare_v0.1/*.html'):
    h = read(p)
    new, n = re.subn(r'<svg class="logo-mark".*?</svg>(?:<span class="logo-word">.*?</span>|<svg class="logo-word".*?</svg>)',
                     lambda m: LOGO, h, flags=re.S)
    if n:
        write(p, new)
        count += n

# 다른 문서에 쓰는 원본: 표식과 글자를 한 줄로 놓은 조합(밝은 바탕용)
lock_w = 34 + 10 + W
write('syscare_v0.1/images/logo.svg',
      "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 %.1f 34' fill='none' stroke-linecap='butt' stroke-linejoin='miter'>"
      "<g transform='translate(0 3)' stroke-linecap='square'><rect x='3' y='5' width='20' height='20' stroke='#14213D' stroke-width='2'/>"
      "<path d='M8 14.5l5 5L25.5 4' stroke='#1F6F4A' stroke-width='3'/></g>"
      "<g transform='translate(40 6)' stroke='#14213D'>%s</g></svg>\n" % (lock_w, BODY.replace('"', "'")))
print('pages updated:', count, 'wordmark width: %.1f' % W)
