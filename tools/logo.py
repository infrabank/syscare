# SYSCARE 로고(체크된 점검 칸 + 직접 그린 글자)를 만들어 각 페이지와 images/ 에 써넣는다.
# 사용(저장소 루트에서): python tools/logo.py
# 표식과 글자를 한 좌표계에 그린다: 대문자 높이 24, 선 굵기 하나(STROKE). 칸의 높이는 대문자 높이와 같고 기준선에 놓인다.
# 글자는 글꼴이 아니라 선으로 그린 도형이며, 둥근 글자(S, C)는 위아래로 0.3씩 넘겨 그려 높이가 같아 보이게 한다.
# 고칠 때는 SVG를 손으로 고치지 않고 이 파일의 좌표를 고쳐 다시 실행한다.
import glob
import io
import re

STROKE = 2.5        # 칸과 글자의 선 굵기
CHECK = 3.4         # 체크의 선 굵기
MARK_GAP = 15.0     # 칸과 첫 글자 사이

# (폭, 경로) : 왼쪽 위가 (0,0), 기준선이 y=24. 좌표는 선의 중심선이다
GLYPHS = {
    'S': (14.9, 'M13.7 4.5C12.6 1.5 10.4 -0.3 7.5 -0.3C4.2 -0.3 1.7 2 1.7 5.4C1.7 8.9 4.3 10.4 7.7 11.6'
                'C11.3 12.9 14 14.5 14 18.2C14 21.8 11.2 24.3 7.6 24.3C4.4 24.3 2 22.5 0.9 19.4'),
    'Y': (17.0, 'M0 0L8.5 12.6L17 0M8.5 12.6V24'),
    'C': (21.4, 'M21.4 4.5A12.3 12.3 0 1 0 21.4 19.5'),
    'A': (21.0, 'M0 24L9.7 0H11.3L21 24M3.8 15.4H17.2'),
    'R': (15.6, 'M0 24V0H8.8A6.2 6.2 0 0 1 8.8 12.4H0M8.2 12.4L15.6 24'),
    'E': (12.6, 'M12.6 0H0V24H12.6M0 11.8H10.8'),
}
# 글자와 그 뒤의 간격. 열린 모양이나 비스듬한 획이 만나는 곳은 좁혀 눈에 보이는 틈을 고르게 한다
WORD = [('S', 5.6), ('Y', 4.2), ('S', 6.4), ('C', 4.0), ('A', 5.4), ('R', 6.6), ('E', 0)]


def build():
    x = 24 + MARK_GAP
    letters = []
    for ch, gap in WORD:
        w, d = GLYPHS[ch]
        letters.append('<path transform="translate(%.1f 0)" d="%s"/>' % (x, d))
        x += w + gap
    return x, ''.join(letters)


RIGHT, LETTERS = build()
VIEWBOX = '%.1f -5.5 %.1f 32' % (-STROKE / 2, RIGHT + STROKE)
BOX = '<rect class="logo-box" x="0" y="0" width="24" height="24"/>'
TICK = '<path class="logo-check" d="M5.6 12.4l5.2 5.4L25.4 -3.4"/>'
LOGO = ('<svg class="logo" viewBox="%s" aria-hidden="true" focusable="false">%s<g class="logo-word">%s</g>%s</svg>'
        % (VIEWBOX, BOX, LETTERS, TICK))


def read(p):
    return io.open(p, encoding='utf-8', newline='').read()


def write(p, s):
    io.open(p, 'w', encoding='utf-8', newline='').write(s)


OLD = re.compile(r'<svg class="logo-mark".*?</svg><svg class="logo-word".*?</svg>|<svg class="logo" .*?</svg>', re.S)
count = 0
for p in glob.glob('syscare_v0.1/*.html'):
    h = read(p)
    new, n = OLD.subn(lambda m: LOGO, h)
    if n:
        write(p, new)
        count += n

# 다른 문서에 쓰는 원본(밝은 바탕용): 색과 굵기를 파일 안에 적어 둔다
write('syscare_v0.1/images/logo.svg',
      "<svg xmlns='http://www.w3.org/2000/svg' viewBox='%s' fill='none' stroke='#14213D' stroke-width='%s' stroke-linejoin='miter'>"
      "<rect x='0' y='0' width='24' height='24'/><g>%s</g>"
      "<path d='M5.6 12.4l5.2 5.4L25.4 -3.4' stroke='#1F6F4A' stroke-width='%s'/></svg>\n"
      % (VIEWBOX, STROKE, LETTERS.replace('"', "'"), CHECK))
write('syscare_v0.1/images/logo-mark.svg',
      "<svg xmlns='http://www.w3.org/2000/svg' viewBox='-2 -6 30 32' fill='none' stroke='#14213D' stroke-width='%s'>"
      "<rect x='0' y='0' width='24' height='24'/><path d='M5.6 12.4l5.2 5.4L25.4 -3.4' stroke='#1F6F4A' stroke-width='%s'/></svg>\n"
      % (STROKE, CHECK))
print('pages updated:', count, 'viewBox:', VIEWBOX)
