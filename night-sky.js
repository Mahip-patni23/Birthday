// Builds the night-sky background used on every page (styles in night-sky.css).
(function () {
    const STAR_COUNT = 150;

    const sky = document.createElement('div');
    sky.className = 'night-sky';

    const moon = document.createElement('div');
    moon.className = 'moon';
    sky.appendChild(moon);

    for (let i = 0; i < STAR_COUNT; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        const size = Math.random() * 2 + 1; // 1px - 3px
        star.style.width = size + 'px';
        star.style.height = size + 'px';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.setProperty('--duration', (Math.random() * 3 + 2) + 's');
        star.style.setProperty('--delay', (Math.random() * -5) + 's');
        sky.appendChild(star);
    }

    document.body.prepend(sky);

    // A shooting star every 3-7 seconds, starting in the upper-right area.
    function launchShootingStar() {
        const shootingStar = document.createElement('div');
        shootingStar.className = 'shooting-star';
        shootingStar.style.left = (Math.random() * 60 + 40) + '%';
        shootingStar.style.top = (Math.random() * 35) + '%';
        sky.appendChild(shootingStar);
        shootingStar.addEventListener('animationend', () => shootingStar.remove());

        setTimeout(launchShootingStar, Math.random() * 4000 + 3000);
    }

    setTimeout(launchShootingStar, 1500);
})();
