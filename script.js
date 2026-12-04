/**
 * Parth Damor — Work-first portfolio script
 */

document.addEventListener('DOMContentLoaded', () => {
    function refreshIcons() {
        if (window.lucide) {
            window.lucide.createIcons();
        }
    }
    refreshIcons();

    /* ======================================================================
       MOBILE DRAWER
       ====================================================================== */
    const menuBtn = document.getElementById('mobile-menu-btn');
    const closeBtn = document.getElementById('mobile-close-btn');
    const drawer = document.getElementById('mobile-drawer');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    function openDrawer() {
        if (!drawer) return;
        drawer.classList.add('open');
        drawer.setAttribute('aria-hidden', 'false');
        if (menuBtn) menuBtn.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
    }

    function closeDrawer() {
        if (!drawer) return;
        drawer.classList.remove('open');
        drawer.setAttribute('aria-hidden', 'true');
        if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    }

    if (menuBtn) menuBtn.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    mobileLinks.forEach(link => link.addEventListener('click', closeDrawer));

    /* ======================================================================
       TOP 6 FEATURED SHOOTS STRIP (ABOVE THE FOLD)
       ====================================================================== */
    const topWorkStrip = document.getElementById('top-work-strip');

    function renderTopShoots() {
        if (!topWorkStrip || typeof shootsData === 'undefined') return;
        const featured = shootsData.filter(s => s.featured).slice(0, 6);
        topWorkStrip.innerHTML = '';

        featured.forEach(item => {
            const card = document.createElement('article');
            card.className = 'top-shoot-card';
            card.setAttribute('tabindex', '0');
            card.setAttribute('role', 'button');
            card.setAttribute('aria-label', `${item.title} (${item.duration})`);

            card.innerHTML = `
                <div class="top-shoot-media">
                    <img src="${item.image}" alt="${item.title}" loading="eager">
                    <span class="reel-pill">
                        <i data-lucide="play" class="icon"></i>
                        <span class="tabular">${item.duration}</span>
                    </span>
                </div>
                <div class="top-shoot-meta">
                    <div class="top-shoot-title">${item.title}</div>
                    <div class="top-shoot-sub">${item.occasion}</div>
                </div>
            `;

            card.addEventListener('click', () => openViewer(item));
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openViewer(item);
                }
            });
            topWorkStrip.appendChild(card);
        });
    }

    /* ======================================================================
       ALL SELECTED SHOOTS GRID & FILTERS
       ====================================================================== */
    const workGrid = document.getElementById('work-grid');
    const filterTabs = document.querySelectorAll('.filter-tab');

    function renderWorkGrid(filter = 'all') {
        if (!workGrid || typeof shootsData === 'undefined') return;

        let list = shootsData;
        if (filter === 'reels') {
            list = shootsData.filter(s => Boolean(s.reel));
        } else if (filter !== 'all') {
            list = shootsData.filter(s => s.category === filter);
        }

        workGrid.innerHTML = '';

        list.forEach(item => {
            const card = document.createElement('article');
            card.className = 'work-card';
            card.setAttribute('tabindex', '0');
            card.setAttribute('role', 'button');
            card.setAttribute('aria-label', `${item.title} — ${item.occasion}`);

            const badgeIcon = item.reel ? 'play' : 'camera';

            card.innerHTML = `
                <div class="work-thumb">
                    <img src="${item.image}" alt="${item.title}" loading="lazy">
                    <span class="reel-pill">
                        <i data-lucide="${badgeIcon}" class="icon"></i>
                        <span class="tabular">${item.duration}</span>
                    </span>
                </div>
                <div class="work-body">
                    <h3 class="work-title">${item.title}</h3>
                    <div class="work-meta-row">
                        <span>${item.occasion}</span>
                        <span class="work-duration tabular">${item.shotOn}</span>
                    </div>
                </div>
            `;

            card.addEventListener('click', () => openViewer(item));
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openViewer(item);
                }
            });

            workGrid.appendChild(card);
        });

        refreshIcons();
    }

    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => {
                t.classList.remove('active');
                t.setAttribute('aria-selected', 'false');
            });
            tab.classList.add('active');
            tab.setAttribute('aria-selected', 'true');
            renderWorkGrid(tab.getAttribute('data-filter'));
        });
    });

    renderTopShoots();
    renderWorkGrid('all');

    /* ======================================================================
       CLIENT REVIEWS
       ====================================================================== */
    const reviewsCol = document.getElementById('reviews-col');

    function renderReviews() {
        if (!reviewsCol || typeof clientReviews === 'undefined') return;
        reviewsCol.innerHTML = '';

        clientReviews.forEach(r => {
            const card = document.createElement('article');
            card.className = 'review-card';

            const stars = Array(5).fill('<i data-lucide="star" class="icon"></i>').join('');

            card.innerHTML = `
                <div>
                    <div class="review-stars-row" aria-label="5 out of 5 stars">${stars}</div>
                    <p class="review-text">"${r.text}"</p>
                </div>
                <div class="review-footer">
                    <div>
                        <div class="review-author">${r.name}</div>
                        <div class="review-source">${r.context}</div>
                    </div>
                    <a href="${r.link}" target="_blank" rel="noopener" class="review-verify-link" aria-label="Verify review on Google Maps" title="Verify on Google Maps">
                        <i data-lucide="arrow-up-right" class="icon"></i>
                    </a>
                </div>
            `;
            reviewsCol.appendChild(card);
        });

        refreshIcons();
    }

    renderReviews();

    /* ======================================================================
       VIEWER MODAL (REEL PLAYER & PHOTO LIGHTBOX)
       ====================================================================== */
    const viewerModal = document.getElementById('viewer-modal');
    const viewerBackdrop = document.getElementById('viewer-backdrop');
    const viewerClose = document.getElementById('viewer-close');
    const viewerMediaBox = document.getElementById('viewer-media-box');
    const viewerTag = document.getElementById('viewer-tag');
    const viewerTitle = document.getElementById('viewer-title');
    const viewerNote = document.getElementById('viewer-note');
    const viewerLocation = document.getElementById('viewer-location');
    const viewerFormat = document.getElementById('viewer-format');
    const viewerGear = document.getElementById('viewer-gear');
    const viewerWhatsappBtn = document.getElementById('viewer-whatsapp-btn');
    const viewerDetailLink = document.getElementById('viewer-detail-link');

    function openViewer(item) {
        if (!viewerModal || !viewerMediaBox) return;

        viewerMediaBox.innerHTML = '';

        if (item.reel) {
            const video = document.createElement('video');
            video.src = item.reel;
            video.poster = item.image;
            video.controls = true;
            video.autoplay = true;
            video.playsInline = true;
            video.loop = true;
            viewerMediaBox.appendChild(video);
        } else {
            const img = document.createElement('img');
            img.src = item.image;
            img.alt = item.title;
            viewerMediaBox.appendChild(img);
        }

        if (viewerTag) viewerTag.textContent = item.occasion;
        if (viewerTitle) viewerTitle.textContent = item.title;
        if (viewerNote) viewerNote.textContent = item.note;
        if (viewerLocation) viewerLocation.textContent = item.location;
        if (viewerFormat) viewerFormat.textContent = item.duration;
        if (viewerGear) viewerGear.textContent = item.shotOn;

        if (viewerWhatsappBtn) {
            const msg = encodeURIComponent(`Hi Parth, I liked your "${item.title}" shoot and want to book something similar.`);
            viewerWhatsappBtn.href = `https://wa.me/919428528001?text=${msg}`;
        }

        if (viewerDetailLink) {
            viewerDetailLink.href = `project.html?id=${item.id}`;
        }

        viewerModal.classList.add('open');
        viewerModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        refreshIcons();
    }

    function closeViewer() {
        if (!viewerModal) return;
        const video = viewerMediaBox ? viewerMediaBox.querySelector('video') : null;
        if (video) {
            video.pause();
            video.removeAttribute('src');
        }
        viewerModal.classList.remove('open');
        viewerModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    if (viewerClose) viewerClose.addEventListener('click', closeViewer);
    if (viewerBackdrop) viewerBackdrop.addEventListener('click', closeViewer);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeViewer();
            closeDrawer();
        }
    });

    /* ======================================================================
       OCCASION INTENT BUTTONS & WHATSAPP BOOKING FORM
       ====================================================================== */
    const intentBtns = document.querySelectorAll('.intent-btn');
    const guestMessage = document.getElementById('guest-message');
    const bookingForm = document.getElementById('booking-form');

    intentBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            intentBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const msg = btn.getAttribute('data-message');
            if (guestMessage && msg) {
                guestMessage.value = msg;
            }
        });
    });

    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('guest-name').value.trim();
            const msg = guestMessage ? guestMessage.value.trim() : '';
            const fullText = encodeURIComponent(`Hi Parth, I am ${name}.\n\n${msg}`);
            window.open(`https://wa.me/919428528001?text=${fullText}`, '_blank', 'noopener');
        });
    }
});
