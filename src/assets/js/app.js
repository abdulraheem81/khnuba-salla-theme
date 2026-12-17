/**
 * Nukhba Salla Theme (نخبة سلة) - Interactive Scripts
 */
document.addEventListener('DOMContentLoaded', () => {
    // 1. Sticky Header Scroll Effect
    const header = document.getElementById('main-header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 20) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }, { passive: true });
    }

    // 2. Flash Sale Countdown Timer
    const countdownEl = document.getElementById('flash-countdown');
    if (countdownEl) {
        const endDateStr = countdownEl.getAttribute('data-end') || '2026-12-31T23:59:59';
        const targetTime = new Date(endDateStr).getTime();

        const updateTimer = () => {
            const now = Date.now();
            const diff = Math.max(0, targetTime - now);

            const days = Math.floor(diff / (1000 * 60 * 60 * 24));
            const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
            const mins = Math.floor((diff / (1000 * 60)) % 60);
            const secs = Math.floor((diff / 1000) % 60);

            const pad = (n) => String(n).padStart(2, '0');
            const dEl = document.getElementById('cd-days');
            const hEl = document.getElementById('cd-hours');
            const mEl = document.getElementById('cd-mins');
            const sEl = document.getElementById('cd-secs');

            if (dEl) dEl.textContent = pad(days);
            if (hEl) hEl.textContent = pad(hours);
            if (mEl) mEl.textContent = pad(mins);
            if (sEl) sEl.textContent = pad(secs);
        };

        updateTimer();
        setInterval(updateTimer, 1000);
    }

    // 3. FAQ Accordion Toggle
    document.querySelectorAll('.faq-question').forEach((btn) => {
        btn.addEventListener('click', () => {
            const item = btn.closest('.faq-item');
            const isOpen = item.classList.contains('open');
            document.querySelectorAll('.faq-item.open').forEach((el) => {
                el.classList.remove('open');
                el.querySelector('.faq-question')?.setAttribute('aria-expanded', 'false');
            });
            if (!isOpen) {
                item.classList.add('open');
                btn.setAttribute('aria-expanded', 'true');
            }
        });
    });

    // 4. Global Toast Helper
    window.nukhbaToast = (message, duration = 3500) => {
        const toast = document.getElementById('nukhba-toast');
        if (!toast) return;
        toast.textContent = message;
        toast.classList.add('show');
        clearTimeout(window._nukhbaToastTimer);
        window._nukhbaToastTimer = setTimeout(() => {
            toast.classList.remove('show');
        }, duration);
    };
});
