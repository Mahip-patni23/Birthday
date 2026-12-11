/* Wedding invitation page.
 * Edit CONFIG to put in your real names, date and venue. Everything on the page reads from it.
 */
const CONFIG = {
    partner1: 'Tanya',
    partner1Emoji: '🐼',
    partner2: 'Mahip',
    partner2Emoji: '👱‍♂️',
    date: '',                      // YYYY-MM-DD, e.g. '2027-06-12'. Leave '' while it's not fixed yet.
    venue: '',                     // e.g. 'The Grand Palace, Udaipur'. Leave '' while it's not fixed yet.
    tbdText: 'To Be Decided',      // shown in place of a missing date or venue
    letter: 'We have waited for this evening for a long time, and we would love to spend it with ' +
            'the people we hold closest. Please join us for a night of music, candlelight and ' +
            'dancing as we promise each other forever.',
    monthsBefore: 4,               // how many calendar pages to turn before the wedding month
    music: 'invitation-music.mp3'
};

(() => {
    const hasDate = /^\d{4}-\d{2}-\d{2}$/.test(CONFIG.date || '');
    const [wy, wm, wd] = hasDate ? CONFIG.date.split('-').map(Number) : [0, 0, 0];
    const weddingDate = hasDate ? new Date(wy, wm - 1, wd) : null;
    const venueText = CONFIG.venue && CONFIG.venue.trim() ? CONFIG.venue : `Venue: ${CONFIG.tbdText}`;
    const pad = n => String(n).padStart(2, '0');
    const initials = `${CONFIG.partner1.trim()[0] || ''} & ${CONFIG.partner2.trim()[0] || ''}`.toUpperCase();

    /* ---------- Fill text from CONFIG ---------- */
    // Names are shown with their emoji in front, e.g. "🐼 Tanya"
    document.querySelectorAll('[data-name]').forEach(el => {
        const key = el.dataset.name;
        const emoji = CONFIG[key + 'Emoji'];
        el.textContent = emoji ? `${emoji} ${CONFIG[key]}` : CONFIG[key];
    });
    document.querySelectorAll('[data-field="initials"]').forEach(el => { el.textContent = initials; });
    document.querySelectorAll('[data-field="venue"]').forEach(el => { el.textContent = venueText; });
    document.querySelectorAll('[data-field="letter"]').forEach(el => { el.textContent = CONFIG.letter; });
    const dateLine = document.getElementById('dateLine');
    const finalDate = document.getElementById('finalDate');
    if (hasDate) {
        dateLine.textContent = `${pad(wd)} ${pad(wm)} ${wy}`;
        finalDate.textContent = weddingDate.toLocaleDateString('en-GB', {
            weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
        });
    } else {
        dateLine.textContent = `Date: ${CONFIG.tbdText}`;
        finalDate.textContent = `Date: ${CONFIG.tbdText}`;
        dateLine.classList.add('tbd');
        finalDate.classList.add('tbd');
    }

    const stage = document.getElementById('stage');
    const sleep = ms => new Promise(r => setTimeout(r, ms));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    /* =================================================================
       Glitter cover
       ================================================================= */
    const gCanvas = document.getElementById('glitter');
    const g = gCanvas.getContext('2d');
    const palette = ['#4d0510', '#6e0918', '#8f0f22', '#b0162c', '#c9213a', '#e4475f'];
    let gW = 0, gH = 0, grains = [], baseAlpha = 1, blowing = false, blowStart = 0, glitterDone = false;
    // How slowly the glitter blows away: the dark base fades over BLOW_FADE_MS, and grains
    // start drifting over BLOW_SPREAD_MS (bottom first). The last grains clear after about 4.5s.
    const BLOW_FADE_MS = 4000;
    const BLOW_SPREAD_MS = 1500;

    function initGlitter() {
        const rect = stage.getBoundingClientRect();
        gW = rect.width; gH = rect.height;
        gCanvas.width = gW * dpr; gCanvas.height = gH * dpr;
        g.setTransform(dpr, 0, 0, dpr, 0, 0);
        const count = Math.min(5200, Math.floor(gW * gH / 70));
        grains = [];
        for (let i = 0; i < count; i++) {
            const white = Math.random() < 0.13;
            grains.push({
                x: Math.random() * gW,
                y: Math.random() * gH,
                r: white ? 0.6 + Math.random() * 1.7 : 0.5 + Math.random() * 1.3,
                c: white ? '#fff' : palette[(Math.random() * palette.length) | 0],
                white,
                ph: Math.random() * Math.PI * 2,
                sp: 1 + Math.random() * 3,
                vx: 0, vy: 0, delay: 0, a: 1
            });
        }
    }

    function drawGlitter(t) {
        g.clearRect(0, 0, gW, gH);
        if (baseAlpha > 0) {
            const grad = g.createRadialGradient(gW / 2, gH * 0.45, 0, gW / 2, gH * 0.45, gH * 0.8);
            grad.addColorStop(0, '#6a0a19');
            grad.addColorStop(0.6, '#3e0510');
            grad.addColorStop(1, '#1c0207');
            g.globalAlpha = baseAlpha;
            g.fillStyle = grad;
            g.fillRect(0, 0, gW, gH);
        }
        const since = blowing ? t - blowStart : 0;
        let alive = 0;
        for (const p of grains) {
            if (blowing && since > p.delay) {
                p.x += p.vx; p.y += p.vy;
                p.vy -= 0.025; p.vx *= 1.004;
                p.a -= 0.0045;
            }
            if (p.a <= 0 || p.x < -10 || p.x > gW + 10 || p.y < -10) continue;
            alive++;
            let a = p.a;
            if (p.white) a *= 0.45 + 0.55 * Math.abs(Math.sin(t / 1000 * p.sp + p.ph));
            g.globalAlpha = a;
            g.fillStyle = p.c;
            if (p.r < 1.1) {
                g.fillRect(p.x, p.y, p.r * 1.6, p.r * 1.6);
            } else {
                g.beginPath();
                g.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                g.fill();
            }
        }
        g.globalAlpha = 1;
        if (blowing) baseAlpha = Math.max(0, 1 - since / BLOW_FADE_MS);
        if (blowing && alive === 0 && baseAlpha === 0) {
            glitterDone = true;
            gCanvas.style.display = 'none';
            return;
        }
        requestAnimationFrame(drawGlitter);
    }

    function blowAway() {
        // Wind comes from the bottom centre, the way breath hits a phone screen.
        const ox = gW / 2, oy = gH * 1.15;
        for (const p of grains) {
            const dx = p.x - ox, dy = p.y - oy;
            const d = Math.hypot(dx, dy) || 1;
            const speed = 1.4 + Math.random() * 3.2;
            p.vx = dx / d * speed + (Math.random() - 0.5) * 1.2;
            p.vy = dy / d * speed - Math.random() * 0.8;
            p.delay = (gH - p.y) / gH * BLOW_SPREAD_MS + Math.random() * 600;
        }
        blowing = true;
        blowStart = performance.now();
        gCanvas.style.pointerEvents = 'none';
    }

    initGlitter();
    requestAnimationFrame(drawGlitter);
    window.addEventListener('resize', () => { if (!blowing) initGlitter(); });

    /* =================================================================
       Falling sparkles over the stage
       ================================================================= */
    const sCanvas = document.getElementById('sparkles');
    const s = sCanvas.getContext('2d');
    let sW = 0, sH = 0, dust = [];

    function initSparkles() {
        const rect = stage.getBoundingClientRect();
        sW = rect.width; sH = rect.height;
        sCanvas.width = sW * dpr; sCanvas.height = sH * dpr;
        s.setTransform(dpr, 0, 0, dpr, 0, 0);
        dust = Array.from({ length: 110 }, () => ({
            x: Math.random() * sW,
            y: Math.random() * sH,
            r: 0.5 + Math.random() * 1.6,
            vy: 0.15 + Math.random() * 0.5,
            vx: (Math.random() - 0.5) * 0.2,
            ph: Math.random() * 6.28,
            sp: 1 + Math.random() * 2.5
        }));
    }

    function drawSparkles(t) {
        s.clearRect(0, 0, sW, sH);
        for (const p of dust) {
            p.y += p.vy; p.x += p.vx + Math.sin(t / 1500 + p.ph) * 0.15;
            if (p.y > sH + 4) { p.y = -4; p.x = Math.random() * sW; }
            s.globalAlpha = 0.25 + 0.75 * Math.abs(Math.sin(t / 1000 * p.sp + p.ph));
            s.fillStyle = '#fff';
            s.beginPath();
            s.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            s.fill();
        }
        requestAnimationFrame(drawSparkles);
    }
    initSparkles();
    requestAnimationFrame(drawSparkles);
    window.addEventListener('resize', initSparkles);

    /* =================================================================
       Dancing couple: turns on the podium like a music-box figure.
       View A (bride in front) shows while facing us, view B (mirrored,
       groom in front) while facing away; width narrows as they turn.
       ================================================================= */
    const dancer = document.getElementById('dancer');
    const viewA = document.getElementById('viewA');
    const viewB = document.getElementById('viewB');
    const gownSwing = document.getElementById('gownSwing');
    const danceShadow = document.getElementById('danceShadow');
    const TURN_SECONDS = 7;
    const smooth = (e0, e1, x) => { const t = clamp01((x - e0) / (e1 - e0)); return t * t * (3 - 2 * t); };
    function clamp01(v) { return Math.min(1, Math.max(0, v)); }
    let theta = 0, lastT = performance.now();

    function dance(now) {
        const dt = Math.min(50, now - lastT);
        lastT = now;
        theta += dt / 1000 * (Math.PI * 2 / TURN_SECONDS);
        const c = Math.cos(theta), sn = Math.sin(theta);

        const a = smooth(-0.15, 0.15, c);
        viewA.setAttribute('opacity', a.toFixed(3));
        viewB.setAttribute('opacity', (1 - a).toFixed(3));

        const sx = 0.62 + 0.38 * Math.abs(c);
        const ox = sn * 12;
        const bob = -Math.abs(Math.sin(theta * 2)) * 3;
        dancer.setAttribute('transform',
            `translate(${(200 + ox).toFixed(2)} ${(692 + bob).toFixed(2)}) scale(${sx.toFixed(3)} 1) translate(-200 -692)`);
        // the skirt trails behind the turn
        gownSwing.setAttribute('transform', `translate(90 112) skewX(${(-sn * 8).toFixed(2)}) translate(-90 -112)`);
        danceShadow.setAttribute('cx', (200 + ox).toFixed(2));
        requestAnimationFrame(dance);
    }
    requestAnimationFrame(dance);

    /* =================================================================
       Music
       ================================================================= */
    const soundBtn = document.getElementById('soundToggle');
    const music = new Audio(CONFIG.music);
    music.loop = true;
    music.volume = 0;

    function fadeMusicTo(target) {
        const step = () => {
            const diff = target - music.volume;
            if (Math.abs(diff) < 0.02) { music.volume = target; return; }
            music.volume = Math.min(1, Math.max(0, music.volume + Math.sign(diff) * 0.02));
            requestAnimationFrame(step);
        };
        step();
    }

    function startMusic() {
        soundBtn.hidden = false;
        music.play().then(() => {
            soundBtn.classList.remove('muted', 'nudge');
            fadeMusicTo(0.7);
        }).catch(() => {
            // Autoplay blocked (e.g. revealed by blowing, not tapping). Let the user start it.
            soundBtn.classList.add('muted', 'nudge');
        });
    }

    soundBtn.addEventListener('click', () => {
        if (music.paused) {
            music.play().then(() => fadeMusicTo(0.7)).catch(() => {});
            soundBtn.classList.remove('muted', 'nudge');
        } else {
            music.pause();
            soundBtn.classList.add('muted');
        }
    });

    /* =================================================================
       Blow detection (microphone). Works on localhost / https only.
       ================================================================= */
    let micStream = null, micCtx = null;

    async function listenForBlow() {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return;
        try {
            micStream = await navigator.mediaDevices.getUserMedia({
                audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false }
            });
        } catch (e) {
            return; // denied: tapping still works
        }
        if (revealed) { stopMic(); return; }
        micCtx = new (window.AudioContext || window.webkitAudioContext)();
        if (micCtx.state === 'suspended') micCtx.resume().catch(() => {});
        const src = micCtx.createMediaStreamSource(micStream);
        const analyser = micCtx.createAnalyser();
        analyser.fftSize = 1024;
        src.connect(analyser);
        const buf = new Float32Array(analyser.fftSize);
        document.getElementById('tapHint').textContent = 'one gentle breath… or simply tap';

        let loudFrames = 0;
        const check = () => {
            if (revealed) return;
            analyser.getFloatTimeDomainData(buf);
            let sum = 0;
            for (let i = 0; i < buf.length; i++) sum += buf[i] * buf[i];
            const rms = Math.sqrt(sum / buf.length);
            loudFrames = rms > 0.12 ? loudFrames + 1 : 0;
            if (loudFrames > 5) reveal();
            else requestAnimationFrame(check);
        };
        check();
    }

    function stopMic() {
        if (micStream) micStream.getTracks().forEach(t => t.stop());
        if (micCtx) micCtx.close().catch(() => {});
        micStream = null; micCtx = null;
    }

    /* =================================================================
       Reveal sequence
       ================================================================= */
    let revealed = false;
    const $ = sel => stage.querySelector(sel);

    async function reveal() {
        if (revealed) return;
        revealed = true;
        stopMic();
        document.getElementById('glitterUi').classList.add('gone');
        blowAway();
        startMusic();

        await sleep(1500); stage.classList.add('lit');
        await sleep(1700); $('.families').classList.add('in');
        await sleep(1000); stage.classList.add('open');
        await sleep(1500); stage.querySelectorAll('.write')[0].classList.add('in');
        await sleep(2600); $('.amp').classList.add('in');
        await sleep(1000); stage.querySelectorAll('.write')[1].classList.add('in');
        await sleep(3400); $('.invites').classList.add('in');
        await sleep(700);  $('.date-line').classList.add('in');
        await sleep(600);  $('.venue').classList.add('in');
        await sleep(800);
        document.body.classList.remove('locked');
        document.getElementById('scrollHint').classList.add('in');
    }

    gCanvas.addEventListener('click', reveal);
    window.addEventListener('keydown', e => { if (!revealed && (e.key === 'Enter' || e.key === ' ')) reveal(); });
    listenForBlow();

    /* =================================================================
       Silk section: envelope rises in, letter slides out on scroll
       ================================================================= */
    const silk = document.getElementById('silk');
    const envelope = document.getElementById('envelope');
    const letter = document.getElementById('letter');
    const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
    const ease = t => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

    function onScroll() {
        const vh = window.innerHeight;
        const rect = silk.getBoundingClientRect();
        const enter = clamp(1 - rect.top / vh, 0, 1);
        // finish a little before the section ends so the open letter rests on screen for a moment
        const progress = ease(clamp(-rect.top / ((rect.height - vh) * 0.8), 0, 1));

        const envH = envelope.offsetHeight;
        const envTop = envelope.offsetTop;     // layout position, ignores transforms
        const letterH = letter.offsetHeight;

        // Letter: starts with only its top peeking out, ends fully out with its bottom just
        // above the envelope's front pocket.
        const start = letterH - envH * 0.7;
        const end = -envH * 0.9;
        letter.style.setProperty('--letter-y', `${start + (end - start) * progress}px`);

        // Envelope slides down as the letter comes out, so the whole letter fits and ends centred.
        const finalLetterTop = Math.max(12, (vh - letterH) / 2);
        const restingLetterTop = envTop + envH * 0.1 - letterH;   // letter top if the envelope didn't move
        const envDrop = clamp(finalLetterTop - restingLetterTop, 0, envH * 1.3);

        const entryOffset = (1 - ease(enter)) * 0.45 * vh;
        envelope.style.setProperty('--env-y', `${entryOffset + envDrop * progress}px`);
        envelope.style.setProperty('--env-o', enter.toFixed(3));

        const hint = document.getElementById('scrollHint');
        if (window.scrollY > 40) hint.classList.remove('in');
    }
    window.addEventListener('scroll', () => requestAnimationFrame(onScroll), { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();

    /* =================================================================
       Save the date: flip calendar
       ================================================================= */
    const pagesEl = document.getElementById('calPages');
    const months = [];
    if (hasDate) {
        // the months leading up to the wedding month, ending on it
        for (let i = CONFIG.monthsBefore; i >= 0; i--) months.push(new Date(wy, wm - 1 - i, 1));
    } else {
        // no date yet: turn through the coming months, then land on a "To Be Decided" page
        const now = new Date();
        for (let i = 0; i < CONFIG.monthsBefore; i++) months.push(new Date(now.getFullYear(), now.getMonth() + i, 1));
    }
    const totalPages = months.length + (hasDate ? 0 : 1);

    months.forEach((m, idx) => {
        const page = document.createElement('div');
        page.className = 'cal-page';
        page.style.zIndex = String(totalPages - idx);
        const isWedding = hasDate && idx === months.length - 1;
        const name = m.toLocaleDateString('en-GB', { month: 'long' });
        const firstDow = (m.getDay() + 6) % 7; // Monday first
        const daysIn = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate();

        let cells = ['M', 'T', 'W', 'T', 'F', 'S', 'S'].map(d => `<span class="dow">${d}</span>`).join('');
        for (let i = 0; i < firstDow; i++) cells += '<span></span>';
        for (let d = 1; d <= daysIn; d++) {
            const big = isWedding && d === wd;
            cells += big
                ? `<span class="day big">${d}<span class="heart">♥</span></span>`
                : `<span class="day">${d}</span>`;
        }
        page.innerHTML = `
            <div class="cal-month">${name}</div>
            <div class="cal-year">${m.getFullYear()}</div>
            <div class="cal-grid">${cells}</div>`;
        pagesEl.appendChild(page);
    });

    if (!hasDate) {
        const page = document.createElement('div');
        page.className = 'cal-page cal-tbd-page';
        page.style.zIndex = '1';
        page.innerHTML = `
            <div class="cal-month">Our Day</div>
            <div class="cal-year">COMING SOON</div>
            <div class="cal-tbd">
                <span class="cal-q">?</span>
                <p>${CONFIG.tbdText}</p>
                <span class="heart">♥</span>
            </div>`;
        pagesEl.appendChild(page);
    }

    let current = 0;
    let flipping = false;

    function turnPage() {
        const pages = pagesEl.querySelectorAll('.cal-page');
        if (flipping || current >= pages.length - 1) return;
        flipping = true;
        const page = pages[current];
        page.classList.add('flip');
        page.addEventListener('animationend', () => {
            page.style.visibility = 'hidden';
            current++;
            flipping = false;
            if (current === pages.length - 1) finishCalendar(pages[current]);
        }, { once: true });
    }

    function finishCalendar(page) {
        page.classList.add('is-final');
        document.getElementById('calHint').classList.add('hide');
        document.getElementById('finalNote').classList.add('in');
        heartBurst();
    }

    function heartBurst() {
        const rect = pagesEl.getBoundingClientRect();
        for (let i = 0; i < 18; i++) {
            const h = document.createElement('span');
            h.className = 'float-heart';
            h.textContent = '♥';
            h.style.left = `${rect.left + rect.width * (0.15 + Math.random() * 0.7)}px`;
            h.style.top = `${rect.top + rect.height * 0.6}px`;
            h.style.setProperty('--dx', `${(Math.random() - 0.5) * 120}px`);
            h.style.animationDelay = `${0.8 + Math.random() * 0.9}s`;
            h.style.fontSize = `${10 + Math.random() * 14}px`;
            document.body.appendChild(h);
            setTimeout(() => h.remove(), 4500);
        }
    }

    let downY = null;
    pagesEl.addEventListener('pointerdown', e => { downY = e.clientY; });
    pagesEl.addEventListener('pointerup', e => {
        if (downY === null) return;
        const dy = e.clientY - downY;
        downY = null;
        if (dy < -25 || Math.abs(dy) < 10) turnPage();
    });
    pagesEl.tabIndex = 0;
    pagesEl.setAttribute('role', 'button');
    pagesEl.setAttribute('aria-label', 'Turn calendar page');
    pagesEl.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); turnPage(); }
    });

    /* Pearl string hanging off the calendar */
    const svgNS = 'http://www.w3.org/2000/svg';
    const pearls = document.getElementById('pearls');
    pearls.innerHTML = `<defs><radialGradient id="pearlG" cx="35%" cy="30%" r="70%">
        <stop offset="0" stop-color="#fff"/><stop offset="0.5" stop-color="#ddd6d8"/><stop offset="1" stop-color="#8f8589"/>
        </radialGradient></defs>`;
    const guide = document.createElementNS(svgNS, 'path');
    guide.setAttribute('d', 'M52 0 C 20 40, 4 110, 18 160 C 26 190, 46 176, 34 150 C 26 132, 14 150, 18 160');
    guide.setAttribute('fill', 'none');
    pearls.appendChild(guide);
    const total = guide.getTotalLength();
    for (let l = 0; l < total; l += 5.4) {
        const pt = guide.getPointAtLength(l);
        const c = document.createElementNS(svgNS, 'circle');
        c.setAttribute('cx', pt.x.toFixed(1));
        c.setAttribute('cy', pt.y.toFixed(1));
        c.setAttribute('r', '2.5');
        c.setAttribute('fill', 'url(#pearlG)');
        pearls.appendChild(c);
    }

    /* Fade-in on scroll */
    const io = new IntersectionObserver(entries => {
        entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.25 });
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
})();
