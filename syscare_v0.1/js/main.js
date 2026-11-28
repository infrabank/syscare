// SYSCARE Landing Page - Main JavaScript

document.addEventListener('DOMContentLoaded', function () {
    initCTATracking();
    initCheckDraw();
    initCtaBarTuck();
});

// 모바일 하단 바: 본문의 상담 버튼(히어로, 마지막 구역)이 보이는 동안에는 숨겨 버튼이 겹쳐 보이지 않게 한다
function initCtaBarTuck() {
    const bar = document.querySelector('.mobile-cta-bar');
    const targets = document.querySelectorAll('.hero-cta, .closing .actions');
    if (!bar || !targets.length || !('IntersectionObserver' in window)) return;

    const visible = new Set();
    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) visible.add(entry.target);
            else visible.delete(entry.target);
        });
        bar.classList.toggle('is-tucked', visible.size > 0);
    }, { threshold: 0.5 });

    targets.forEach(target => observer.observe(target));
}

// 점검표 체크 칸: 화면에 들어오면 체크가 순서대로 그려진다
// (체크를 숨기는 is-armed 클래스는 여기서만 붙인다. 이 스크립트가 실패하면 체크는 처음부터 그려진 상태로 남는다)
function initCheckDraw() {
    const rows = document.querySelectorAll('.checks[data-draw] li');
    if (!rows.length) return;

    if (!('IntersectionObserver' in window)) {
        rows.forEach(row => row.classList.add('is-checked'));
        return;
    }

    document.querySelectorAll('.checks[data-draw]').forEach(list => list.classList.add('is-armed'));

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            const row = entry.target;
            const order = Array.prototype.indexOf.call(row.parentNode.children, row);
            setTimeout(function () { row.classList.add('is-checked'); }, order * 140);
            observer.unobserve(row);
        });
    }, { threshold: 0.6 });

    rows.forEach(row => observer.observe(row));
}

// GA4 CTA 클릭 추적 (gtag 미로드 시 무동작)
function initCTATracking() {
    document.querySelectorAll('a[href="diagnosis.html"], a[href^="tel:"]').forEach(link => {
        link.addEventListener('click', function () {
            if (typeof gtag !== 'function') return;

            const isTel = this.getAttribute('href').startsWith('tel:');
            gtag('event', isTel ? 'phone_click' : 'cta_click', {
                'event_category': 'engagement',
                'event_label': this.textContent.trim(),
                'button_location': this.closest('section, header, .mobile-cta-bar')?.id || 'unknown',
                'destination': isTel ? 'phone' : 'diagnosis_page'
            });
        });
    });
}

// Error handling
window.addEventListener('error', function (e) {
    console.error('JavaScript error:', e.error);
});
