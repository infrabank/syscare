# 샘플 보고서 PDF의 쪽을 랜딩의 "검증 가능한 운영" 구역에 쓰는 WebP 그림으로 만든다.
# 사용(저장소 루트에서): python tools/report_pages.py
# 샘플 PDF(syscare_v0.1/files/syscare-monthly-report-sample.pdf)를 다시 만들면 이 스크립트도 다시 실행한다.
import pymupdf
from PIL import Image

PDF = 'syscare_v0.1/files/syscare-monthly-report-sample.pdf'
PAGES = (('cover', 0), ('summary', 1), ('infra', 2))

doc = pymupdf.open(PDF)
for name, index in PAGES:
    pix = doc[index].get_pixmap(dpi=96)
    im = Image.frombytes('RGB', (pix.width, pix.height), pix.samples)
    im = im.resize((720, int(720 * im.height / im.width)), Image.LANCZOS)
    im.save('syscare_v0.1/images/report-%s.webp' % name, 'WEBP', quality=82, method=6)
    print(name, im.size)
