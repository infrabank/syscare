# 머리칸의 등각 투영 구성도 SVG를 만든다. 사용: python iso.py <index.html 경로>
import io, re, sys

C, S = 0.8660254, 0.5


def P(x, y, z=0):
    return ((x - y) * C, (x + y) * S - z)


def pts(ps):
    return ' '.join('%.1f,%.1f' % p for p in ps)


def path(ps, close=False):
    return 'M' + ' L'.join('%.1f %.1f' % p for p in ps) + ('Z' if close else '')


out = []


def poly(ps, cls):
    out.append('<polygon class="%s" points="%s"/>' % (cls, pts(ps)))


def line(ps, cls='il'):
    out.append('<path class="%s" d="%s"/>' % (cls, path(ps)))


def box(x, y, z, w, d, h):
    poly([P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z + h)], 'it')
    poly([P(x, y + d, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x, y + d, z + h)], 'ia')
    poly([P(x + w, y, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x + w, y, z + h)], 'ib')


def label(tx, ty, text, check=True):
    if check:
        out.append('<path class="map-check" d="M%.1f %.1fl4 4 7.5-9.5"/>' % (tx - 22, ty - 5))
    out.append('<text x="%.1f" y="%.1f">%s</text>' % (tx, ty, text))


# 바닥 윤곽
poly([P(-30, -14), P(292, -14), P(292, 215), P(-30, 215)], 'if')

# 바닥의 배선: 랙에서 업무 PC 세 대로, 랙에서 백업으로(점선)
RY, PY = 80, 150
PCS = [90, 170, 250]
line([P(40, RY), P(40, 118), P(PCS[-1] + 23, 118)])
for px in PCS:
    line([P(px + 23, 118), P(px + 23, PY)])
line([P(80, 40), P(180, 40)], 'il idash')

# 랙
RH = 130
box(0, 0, 0, 80, RY, RH)
units = [('방화벽·VPN', 114, 126, 'fw'), ('스위치', 94, 106, 'sw'), ('서버', 66, 88, 'sv'), (None, 40, 62, 'sv'), ('NAS', 10, 34, 'nas')]


def A(x, z):
    return P(x, RY, z)


for name, z0, z1, kind in units:
    poly([A(6, z0), A(74, z0), A(74, z1), A(6, z1)], 'iu')
    zc = (z0 + z1) / 2
    if kind == 'fw':
        for x in (14, 20, 26):
            out.append('<circle class="idot" cx="%.1f" cy="%.1f" r="1.3"/>' % A(x, zc))
        out.append('<circle class="iled" cx="%.1f" cy="%.1f" r="1.6"/>' % A(66, zc))
    elif kind == 'sw':
        for x in range(12, 62, 7):
            poly([A(x, zc - 2), A(x + 4, zc - 2), A(x + 4, zc + 2), A(x, zc + 2)], 'iport')
        out.append('<circle class="iled" cx="%.1f" cy="%.1f" r="1.6"/>' % A(67, zc))
    elif kind == 'sv':
        line([A(12, zc + 4), A(52, zc + 4)])
        line([A(12, zc - 3), A(52, zc - 3)])
        out.append('<circle class="iled" cx="%.1f" cy="%.1f" r="1.8"/>' % A(66, zc))
    else:
        for x in (23, 40, 57):
            line([A(x, z0), A(x, z1)])
    if name:
        lx, ly = A(0, zc)
        line([(-112, ly), (lx, ly)], 'ilead')
        label(-212, ly + 5, name)

# 인터넷
tx, ty = P(40, 40, RH)
line([(tx, ty), (tx, ty - 30)])
line([(tx - 4, ty - 24), (tx, ty - 31), (tx + 4, ty - 24)])
out.append('<text class="mid" x="%.1f" y="%.1f">인터넷</text>' % (tx, ty - 41))

# 백업 장치
box(180, 12, 0, 56, 52, 46)
for z in (14, 26):
    line([P(186, 64, z), P(230, 64, z)])
out.append('<circle class="iled" cx="%.1f" cy="%.1f" r="1.6"/>' % P(228, 64, 37))
bx, by = P(208, 38, 46)
line([(bx, by), (bx, by - 22)], 'ilead')
label(bx - 4, by - 28, '백업')

# 업무 PC 세 대
for px in PCS:
    box(px - 10, PY - 16, 0, 66, 50, 3)              # 책상 판
    box(px + 12, PY - 6, 3, 22, 14, 2)               # 받침
    box(px + 20, PY, 5, 6, 4, 14)                    # 기둥
    box(px, PY, 17, 46, 4, 30)                       # 모니터
    poly([P(px + 4, PY + 4, 21), P(px + 42, PY + 4, 21), P(px + 42, PY + 4, 43), P(px + 4, PY + 4, 43)], 'iscr')
    line([P(px + 9, PY + 4, 36), P(px + 30, PY + 4, 36)])
    line([P(px + 9, PY + 4, 30), P(px + 24, PY + 4, 30)])
    box(px + 6, PY + 16, 3, 34, 10, 2)               # 자판
lx, ly = P(PCS[0] - 10, PY + 34, 0)
line([(-146, ly), (lx, ly)], 'ilead')
label(-212, ly + 5, '업무 PC')

out.insert(0, '<text class="map-cap" x="-238" y="-130">구성도 예시</text>')
svg = ('<figure class="map"><svg viewBox="-242 -146 512 422" role="img" aria-labelledby="map-title">'
       '<title id="map-title">관리 대상 구성도 예시: 인터넷에 연결된 장비 랙의 방화벽과 VPN, 스위치, 서버, NAS, 그리고 백업 장치와 업무 PC 세 대</title>'
       + ''.join(out) + '</svg></figure>')

p = sys.argv[1]
h = io.open(p, encoding='utf-8', newline='').read()
h, n = re.subn(r'<figure class="map">.*?</figure>', lambda m: svg, h, flags=re.S)
assert n == 1
io.open(p, 'w', encoding='utf-8', newline='').write(h)
print(len(svg))
