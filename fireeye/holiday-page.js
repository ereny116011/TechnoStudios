// FireEye alt sayfaları (download / security) için yılbaşı teması + kar + tıklama patlaması.
(function () {
    const HOLIDAY_KEY = 'ts-holiday';
    const COLORS = ['#ffffff', '#e8b949', '#e5484d', '#2fbf71', '#9ad7ff'];
    let raf = null;
    let flakes = [];
    let burst = [];

    function isSeason(d) {
        d = d || new Date();
        const m = d.getMonth();
        return m === 11 || (m === 0 && d.getDate() <= 6);
    }

    function savedPref() {
        try {
            const v = localStorage.getItem(HOLIDAY_KEY);
            return v === 'on' ? true : v === 'off' ? false : null;
        } catch (e) { return null; }
    }

    function reducedMotion() {
        return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    }

    function updateBtn(on) {
        const btn = document.getElementById('feHolidayBtn');
        if (!btn) return;
        const label = on ? 'Yılbaşı temasını kapat' : 'Yılbaşı Teması';
        btn.title = label;
        btn.setAttribute('aria-label', label);
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        btn.textContent = '🎄';
    }

    function stop() {
        if (raf) { cancelAnimationFrame(raf); raf = null; }
        burst = [];
        const c = document.getElementById('feHolidaySnow');
        if (c && c.getContext) {
            try { c.getContext('2d').clearRect(0, 0, c.width, c.height); } catch (e) {}
        }
    }

    function start() {
        const c = document.getElementById('feHolidaySnow');
        if (!c || !c.getContext || reducedMotion()) return;
        stop();
        const ctx = c.getContext('2d');
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        c.width = Math.floor(window.innerWidth * dpr);
        c.height = Math.floor(window.innerHeight * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const count = Math.max(26, Math.min(80, Math.round(window.innerWidth / 17)));
        flakes = [];
        for (let i = 0; i < count; i++) {
            flakes.push({
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                r: 1 + Math.random() * 2.3,
                speed: 0.35 + Math.random() * 1.05,
                drift: (Math.random() - 0.5) * 0.6,
                phase: Math.random() * Math.PI * 2,
                alpha: 0.35 + Math.random() * 0.5
            });
        }
        let last = performance.now();
        function frame(now) {
            if (!document.body.classList.contains('holiday')) { raf = null; return; }
            const dt = Math.min(3, (now - last) / 16.67);
            last = now;
            const w = window.innerWidth, h = window.innerHeight;
            ctx.clearRect(0, 0, w, h);
            for (let i = 0; i < flakes.length; i++) {
                const f = flakes[i];
                f.phase += 0.018 * dt;
                f.y += f.speed * dt;
                f.x += (f.drift + Math.sin(f.phase) * 0.35) * dt;
                if (f.y > h + 6) { f.y = -6; f.x = Math.random() * w; }
                if (f.x < -6) f.x = w + 6; else if (f.x > w + 6) f.x = -6;
                ctx.beginPath();
                ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(255, 255, 255,' + f.alpha + ')';
                ctx.fill();
            }
            for (let i = burst.length - 1; i >= 0; i--) {
                const p = burst[i];
                p.vy += 0.07 * dt;
                p.vx *= 0.986;
                p.vy *= 0.99;
                p.x += p.vx * dt;
                p.y += p.vy * dt;
                p.life -= p.decay * dt;
                if (p.life <= 0) { burst.splice(i, 1); continue; }
                ctx.globalAlpha = Math.max(0, p.life);
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r * (0.5 + p.life * 0.5), 0, Math.PI * 2);
                ctx.fillStyle = p.color;
                ctx.fill();
            }
            ctx.globalAlpha = 1;
            raf = requestAnimationFrame(frame);
        }
        raf = requestAnimationFrame(frame);
    }

    function spawnBurst(x, y) {
        if (!document.body.classList.contains('holiday') || reducedMotion()) return;
        const n = 14 + Math.floor(Math.random() * 4);
        for (let i = 0; i < n; i++) {
            const a = (Math.PI * 2 * i) / n + Math.random() * 0.5;
            const sp = 1.4 + Math.random() * 3.6;
            burst.push({
                x: x, y: y,
                vx: Math.cos(a) * sp,
                vy: Math.sin(a) * sp - 0.8,
                r: 1.2 + Math.random() * 2.2,
                life: 1,
                decay: 0.014 + Math.random() * 0.016,
                color: COLORS[Math.floor(Math.random() * COLORS.length)]
            });
        }
        if (burst.length > 160) burst.splice(0, burst.length - 160);
    }

    function apply(on, persist) {
        on = !!on;
        document.body.classList.toggle('holiday', on);
        updateBtn(on);
        if (persist) {
            try { localStorage.setItem(HOLIDAY_KEY, on ? 'on' : 'off'); } catch (e) {}
        }
        if (on) start(); else stop();
    }

    function toggle() {
        apply(!document.body.classList.contains('holiday'), true);
    }

    document.addEventListener('pointerdown', function (e) {
        if (e.button !== 0) return;
        if (e.target && e.target.closest && e.target.closest('input, textarea, select')) return;
        spawnBurst(e.clientX, e.clientY);
    }, { passive: true });

    window.addEventListener('resize', function () {
        if (document.body.classList.contains('holiday')) start();
    });

    window.feHolidayToggle = toggle;

    const saved = savedPref();
    apply(saved === null ? isSeason() : saved, false);
})();
