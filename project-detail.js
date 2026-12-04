/**
 * Parth Damor Photography Series // Detailed Case Study Loader
 */

document.addEventListener('DOMContentLoaded', () => {
    function refreshIcons() {
        if (window.lucide) {
            window.lucide.createIcons();
        }
    }
    refreshIcons();

    // Custom Cursor on Desktop
    const cursorDot = document.getElementById('cursor-dot');
    const cursorRing = document.getElementById('cursor-ring');

    if (cursorDot && cursorRing && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        let mouseX = window.innerWidth / 2;
        let mouseY = window.innerHeight / 2;
        let ringX = mouseX;
        let ringY = mouseY;

        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
        });

        function animateRing() {
            ringX += (mouseX - ringX) * 0.15;
            ringY += (mouseY - ringY) * 0.15;
            cursorRing.style.transform = `translate(${ringX}px, ${ringY}px)`;
            requestAnimationFrame(animateRing);
        }
        animateRing();

        const hoverTargets = 'a, button, .series-photo-card';
        document.addEventListener('mouseover', (e) => {
            if (e.target.closest(hoverTargets)) {
                document.body.classList.add('cursor-hover');
            }
        });
        document.addEventListener('mouseout', (e) => {
            if (e.target.closest(hoverTargets)) {
                document.body.classList.remove('cursor-hover');
            }
        });
    }

    // 1. Get Series ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const seriesId = urlParams.get('id');

    if (!seriesId || typeof photographyData === 'undefined') {
        window.location.href = 'index.html#gallery';
        return;
    }

    const series = photographyData.find(item => item.id === seriesId);

    if (!series) {
        window.location.href = 'index.html#gallery';
        return;
    }

    // 2. Set Page Title & Meta
    document.title = `${series.title} | Parth Damor Photography`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
        metaDesc.setAttribute('content', `${series.title} - Photography Series by Parth Damor. ${series.shortDesc}`);
    }

    // 3. Populate Hero & Headings
    const catBadge = document.getElementById('detail-category-badge');
    const titleEl = document.getElementById('detail-title');
    const subtitleEl = document.getElementById('detail-subtitle');
    const dateBadge = document.getElementById('detail-date-badge');
    const primaryImg = document.getElementById('detail-primary-image');

    if (catBadge) catBadge.textContent = series.categoryLabel;
    if (titleEl) titleEl.textContent = series.title;
    if (subtitleEl) subtitleEl.textContent = series.shortDesc;
    if (dateBadge) dateBadge.textContent = series.date;
    if (primaryImg) {
        primaryImg.src = series.coverImage;
        primaryImg.alt = series.title;
    }

    // 4. Populate Narrative
    const storyEl = document.getElementById('detail-story');
    const techEl = document.getElementById('detail-technique');
    const takeawayEl = document.getElementById('detail-takeaway');

    if (storyEl) storyEl.textContent = series.story;
    if (techEl) techEl.textContent = series.technique;
    if (takeawayEl) takeawayEl.textContent = series.takeaway;

    // 5. Populate Specs Sidebar
    const venueEl = document.getElementById('spec-venue');
    const locationEl = document.getElementById('spec-location');
    const gearEl = document.getElementById('spec-gear');
    const lightingEl = document.getElementById('spec-lighting');
    const roleEl = document.getElementById('spec-role');
    const whatsappBtn = document.getElementById('spec-whatsapp-cta');

    if (venueEl) venueEl.textContent = series.venueContext || "The Binge Town (Ahmedabad)";
    if (locationEl) locationEl.textContent = series.location;
    if (gearEl) gearEl.textContent = series.cameraGear;
    if (lightingEl) lightingEl.textContent = series.lighting;
    if (roleEl) roleEl.textContent = series.role;

    if (whatsappBtn) {
        const message = encodeURIComponent(
            `Hi Parth! I saw your photography series "${series.title}" on your portfolio and would like to discuss a similar shoot or assignment!`
        );
        whatsappBtn.href = `https://wa.me/919428528001?text=${message}`;
    }

    // 6. Populate Extended Series Gallery
    const gallerySection = document.getElementById('series-gallery-section');
    const galleryGrid = document.getElementById('series-gallery-grid');

    if (galleryGrid && series.gallery && series.gallery.length > 0) {
        galleryGrid.innerHTML = '';

        series.gallery.forEach(photo => {
            const card = document.createElement('div');
            card.className = 'series-photo-card';

            const photoUrl = typeof photo === 'string' ? photo : photo.url;
            const caption = typeof photo === 'string' ? series.title : (photo.caption || series.title);
            const tag = typeof photo === 'string' ? series.categoryLabel : (photo.tag || series.categoryLabel);

            card.innerHTML = `
                <img src="${photoUrl}" alt="${caption}" loading="lazy">
                <div class="series-photo-info">
                    <h4 class="series-photo-caption">${caption}</h4>
                    <span class="series-photo-tag">${tag}</span>
                </div>
            `;

            // Clicking opens in full view
            card.addEventListener('click', () => {
                window.open(photoUrl, '_blank');
            });

            galleryGrid.appendChild(card);
        });

        if (gallerySection) gallerySection.style.display = 'block';
    } else if (gallerySection) {
        gallerySection.style.display = 'none';
    }

    refreshIcons();
});
