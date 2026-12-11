// Last page: photo gallery (data comes from photos.js), lightbox and heart burst.
(function () {
    const container = document.getElementById('gallery-sections');
    const sections = (typeof photoSections !== 'undefined') ? photoSections : [];
    const allPhotos = [];

    // ---------- Build the gallery ----------
    // All photos go into one grid. The groups in photos.js only organise the file; no headings are shown.
    const sectionEl = document.createElement('div');
    sectionEl.className = 'gallery-section';
    const grid = document.createElement('div');
    grid.className = 'gallery-grid';

    sections.forEach(section => {
        if (!section.photos || section.photos.length === 0) return;

        section.photos.forEach(photo => {
            const index = allPhotos.length;
            allPhotos.push(photo);

            const figure = document.createElement('figure');
            figure.className = 'gallery-item';
            figure.style.setProperty('--tilt', (Math.random() * 4 - 2).toFixed(2) + 'deg');

            const img = document.createElement('img');
            img.src = photo.src;
            img.alt = photo.caption || 'Us';
            img.loading = 'lazy';
            img.addEventListener('error', () => {
                photo.broken = true;
                figure.style.display = 'none';
            });

            figure.appendChild(img);

            if (photo.caption) {
                const caption = document.createElement('figcaption');
                caption.textContent = photo.caption;
                figure.appendChild(caption);
            }

            figure.addEventListener('click', () => openLightbox(index));
            grid.appendChild(figure);
        });
    });

    if (allPhotos.length > 0) {
        sectionEl.appendChild(grid);
        container.appendChild(sectionEl);
    }

    if (allPhotos.length === 0) {
        container.innerHTML = '<p class="gallery-subtitle">More memories coming soon, Sweetheart... 💕</p>';
    }

    // Fade photos in as she scrolls
    const items = document.querySelectorAll('.gallery-item');
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        items.forEach(item => observer.observe(item));
    } else {
        items.forEach(item => item.classList.add('visible'));
    }

    // ---------- Lightbox ----------
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.innerHTML = `
        <button class="lightbox-close" aria-label="Close">&times;</button>
        <button class="lightbox-nav lightbox-prev" aria-label="Previous">&#10094;</button>
        <figure class="lightbox-content">
            <img class="lightbox-img" alt="">
            <figcaption class="lightbox-caption"></figcaption>
            <div class="lightbox-counter"></div>
        </figure>
        <button class="lightbox-nav lightbox-next" aria-label="Next">&#10095;</button>`;
    document.body.appendChild(lightbox);

    const lightboxImg = lightbox.querySelector('.lightbox-img');
    const lightboxCaption = lightbox.querySelector('.lightbox-caption');
    const lightboxCounter = lightbox.querySelector('.lightbox-counter');
    let currentIndex = 0;

    function showPhoto(index) {
        currentIndex = index;
        const photo = allPhotos[index];
        lightboxImg.src = photo.src;
        lightboxImg.alt = photo.caption || 'Us';
        lightboxCaption.textContent = photo.caption || '';
        lightboxCounter.textContent = `${index + 1} / ${allPhotos.length}`;
    }

    function step(direction) {
        let next = currentIndex;
        for (let i = 0; i < allPhotos.length; i++) {
            next = (next + direction + allPhotos.length) % allPhotos.length;
            if (!allPhotos[next].broken) break;
        }
        showPhoto(next);
    }

    function openLightbox(index) {
        showPhoto(index);
        lightbox.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightbox.classList.remove('open');
        document.body.style.overflow = '';
    }

    lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
    lightbox.querySelector('.lightbox-prev').addEventListener('click', e => { e.stopPropagation(); step(-1); });
    lightbox.querySelector('.lightbox-next').addEventListener('click', e => { e.stopPropagation(); step(1); });
    lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });

    document.addEventListener('keydown', e => {
        if (!lightbox.classList.contains('open')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') step(-1);
        if (e.key === 'ArrowRight') step(1);
    });

    // Swipe on phones
    let touchStartX = 0;
    lightbox.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].clientX; }, { passive: true });
    lightbox.addEventListener('touchend', e => {
        const dx = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
    });

    // ---------- Heart burst on the final button ----------
    const loveButton = document.querySelector('.goodbye-btn');
    const loveNote = document.querySelector('.love-note');
    const burstEmojis = ['💖', '💗', '💕', '💍', '❤️', '✨', '🐼'];

    loveButton.addEventListener('click', e => {
        e.preventDefault();
        const rect = loveButton.getBoundingClientRect();
        const originX = rect.left + rect.width / 2;
        const originY = rect.top + rect.height / 2;

        for (let i = 0; i < 40; i++) {
            const heart = document.createElement('div');
            heart.className = 'burst-heart';
            heart.textContent = burstEmojis[Math.floor(Math.random() * burstEmojis.length)];
            const angle = Math.random() * Math.PI * 2;
            const distance = Math.random() * 250 + 80;
            heart.style.left = originX + 'px';
            heart.style.top = originY + 'px';
            heart.style.setProperty('--dx', Math.cos(angle) * distance + 'px');
            heart.style.setProperty('--dy', Math.sin(angle) * distance + 'px');
            heart.style.fontSize = (Math.random() * 18 + 18) + 'px';
            document.body.appendChild(heart);
            heart.addEventListener('animationend', () => heart.remove());
        }

        loveNote.classList.add('show');
    });
})();
