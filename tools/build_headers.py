# syscare_v0.1/_headers 를 다시 만든다: 인라인 스크립트의 해시를 계산해 Content-Security-Policy에 넣는다.
# 사용(저장소 루트에서): python tools/build_headers.py
# 인라인 스크립트(diagnosis.html, security-report-sample.html)를 고치거나 npm run build:report 를 돌린 뒤에는 반드시 다시 실행한다.
# npm run build:report 는 마지막에 이 스크립트를 함께 실행한다.
import re, hashlib, base64, glob, os
root = 'syscare_v0.1/'
hashes = []
for f in sorted(glob.glob(root + '*.html')):
    if os.path.basename(f) in ('booking.html', 'consultation.html'):
        continue  # 리다이렉트 전용 옛 페이지
    s = open(f, encoding='utf-8', newline='').read().replace('\r\n', '\n')
    for m in re.finditer(r'<script\b([^>]*)>(.*?)</script>', s, re.S):
        if 'src=' in m.group(1) or 'ld+json' in m.group(1):
            continue
        h = "'sha256-" + base64.b64encode(hashlib.sha256(m.group(2).encode()).digest()).decode() + "'"
        print(os.path.basename(f), h)
        if h not in hashes:
            hashes.append(h)

csp = "; ".join([
    "default-src 'self'",
    "script-src 'self' " + " ".join(hashes),
    "style-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net",
    "font-src https://cdn.jsdelivr.net",
    "img-src 'self' data:",
    "connect-src 'self' https://formspree.io",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
])

text = f"""# SYSCARE Netlify 헤더 규칙

# 모든 경로: 보안 헤더
# - Content-Security-Policy: 실제로 쓰는 자원만 허용한다.
#   글꼴 CSS와 글꼴 파일은 cdn.jsdelivr.net, 상담 전송은 formspree.io, 그 밖은 같은 출처.
#   스크립트는 같은 출처 파일과, 아래 해시에 해당하는 인라인 스크립트(diagnosis.html, security-report-sample.html)만 실행한다.
#   인라인 스크립트를 고치면 해시가 달라지므로 __tests__/publicSiteQuality.test.js가 이 파일과의 불일치를 알려 준다.
#   style-src의 'unsafe-inline'은 보고서 샘플의 style 속성(표 머리칸 정렬, 스크립트가 쓰는 CSS 변수) 때문이다.
# - X-Frame-Options와 frame-ancestors: 다른 사이트가 이 사이트를 틀에 넣지 못하게 한다.
/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  X-Frame-Options: DENY
  Content-Security-Policy: {csp}

# 정적 자원: 파일 이름에 해시가 없으므로 짧게 캐시하고 매번 갱신 여부를 확인한다
/css/*
  Cache-Control: public, max-age=300, must-revalidate

/js/*
  Cache-Control: public, max-age=300, must-revalidate

/images/*
  Cache-Control: public, max-age=3600, must-revalidate

/files/*
  Cache-Control: public, max-age=3600, must-revalidate

# 관리자 페이지: 검색엔진 색인 차단 (robots.txt에만 의존하지 않음)
/admin-bookings.html
  X-Robots-Tag: noindex, nofollow

/admin-bookings
  X-Robots-Tag: noindex, nofollow

# 상담 완료 페이지: 색인 불필요
/diagnosis_success.html
  X-Robots-Tag: noindex
"""
open(root + '_headers', 'w', encoding='utf-8', newline='\n').write(text)
