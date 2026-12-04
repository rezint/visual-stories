/**
 * Parth Damor Photography Portfolio // Core Interactions & UI Engine
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Lucide Icons
    function refreshIcons() {
        if (window.lucide) {
            window.lucide.createIcons();
        }
    }
    refreshIcons();

    /* ==========================================================================
       CUSTOM CURSOR (DESKTOP)
       ========================================================================== */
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

        // Hover scale trigger on interactive elements
        const hoverTargets = 'a, button, .gallery-card, .scenario-card-btn, input, textarea, select';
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

    /* ==========================================================================
       STICKY HEADER & SCROLL PROGRESS (PSYCHOLOGICAL CONTINUITY)
       ========================================================================== */
    const header = document.getElementById('main-header');
    const scrollProgressBar = document.getElementById('scroll-progress');

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (scrollProgressBar && docHeight > 0) {
            const scrollPercentage = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
            scrollProgressBar.style.width = `${scrollPercentage}%`;
        }

        if (window.scrollY > 40) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }, { passive: true });

    /* ==========================================================================
       MOBILE DRAWER NAVIGATION
       ========================================================================== */
    const mobileMenuTrigger = document.getElementById('mobile-menu-trigger');
    const mobileDrawer = document.getElementById('mobile-drawer');
    const mobileOverlay = document.getElementById('mobile-overlay');
    const mobileCloseBtn = document.getElementById('mobile-close-btn');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    function openMobileMenu() {
        if (mobileDrawer && mobileOverlay) {
            mobileDrawer.classList.add('open');
            mobileOverlay.classList.add('open');
            document.body.style.overflow = 'hidden';
        }
    }

    function closeMobileMenu() {
        if (mobileDrawer && mobileOverlay) {
            mobileDrawer.classList.remove('open');
            mobileOverlay.classList.remove('open');
            document.body.style.overflow = '';
        }
    }

    if (mobileMenuTrigger) mobileMenuTrigger.addEventListener('click', openMobileMenu);
    if (mobileCloseBtn) mobileCloseBtn.addEventListener('click', closeMobileMenu);
    if (mobileOverlay) mobileOverlay.addEventListener('click', closeMobileMenu);
    mobileLinks.forEach(link => link.addEventListener('click', closeMobileMenu));

    /* ==========================================================================
       ACTIVE NAV LINK ON SCROLL
       ========================================================================== */
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links-desktop a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    /* ==========================================================================
       SELECTED PHOTOGRAPHY GALLERY (EDITORIAL ASYMMETRIC GRID)
       ========================================================================== */
    const galleryGrid = document.getElementById('editorial-gallery-grid');
    const galleryFilters = document.querySelectorAll('.gallery-filter-btn');

    // Layout configuration to create an editorial asymmetric rhythm
    const layoutPatterns = [
        { span: 'span-8', aspect: 'aspect-wide' },
        { span: 'span-4', aspect: 'aspect-tall' },
        { span: 'span-4', aspect: 'aspect-square' },
        { span: 'span-4', aspect: 'aspect-square' },
        { span: 'span-4', aspect: 'aspect-square' },
        { span: 'span-6', aspect: 'aspect-wide' },
        { span: 'span-6', aspect: 'aspect-wide' },
        { span: 'span-12', aspect: 'aspect-wide' }
    ];

    function renderGallery(filter = 'all') {
        if (!galleryGrid || typeof photographyData === 'undefined') return;

        galleryGrid.innerHTML = '';

        const filtered = filter === 'all' 
            ? photographyData 
            : photographyData.filter(item => item.category === filter);

        filtered.forEach((item, index) => {
            const pattern = layoutPatterns[index % layoutPatterns.length];
            const card = document.createElement('article');
            card.className = `gallery-card ${pattern.span} ${pattern.aspect}`;
            card.setAttribute('data-category', item.category);
            card.setAttribute('id', `photo-${item.id}`);

            card.innerHTML = `
                <div class="gallery-card-media">
                    <img src="${item.coverImage}" alt="${item.title}" class="gallery-card-img" loading="lazy">
                    <div class="gallery-card-overlay">
                        <span class="gallery-card-category">${item.categoryLabel}</span>
                        <h3 class="gallery-card-title">${item.title}</h3>
                        <p class="gallery-card-desc">${item.shortDesc}</p>
                        <div class="gallery-card-meta">
                            <span><i data-lucide="map-pin" style="width: 12px;"></i> ${item.location}</span>
                            <span><i data-lucide="camera" style="width: 12px;"></i> ${item.cameraGear}</span>
                            <span><i data-lucide="arrow-up-right" style="width: 12px; color: var(--accent-gold);"></i> View</span>
                        </div>
                    </div>
                </div>
            `;

            // Open Lightbox on click
            card.addEventListener('click', () => {
                openLightbox(item);
            });

            galleryGrid.appendChild(card);
        });

        refreshIcons();
    }

    // Filter Buttons Event Listeners
    galleryFilters.forEach(btn => {
        btn.addEventListener('click', () => {
            galleryFilters.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filterValue = btn.getAttribute('data-filter');
            renderGallery(filterValue);
        });
    });

    renderGallery('all');

    /* ==========================================================================
       FULLSCREEN LIGHTBOX MODAL
       ========================================================================== */
    const lightboxModal = document.getElementById('lightbox-modal');
    const lightboxBackdrop = document.getElementById('lightbox-backdrop');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCategory = document.getElementById('lightbox-category');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxDesc = document.getElementById('lightbox-desc');
    const lightboxLocation = document.getElementById('lightbox-location');
    const lightboxVenue = document.getElementById('lightbox-venue');
    const lightboxGear = document.getElementById('lightbox-gear');
    const lightboxLighting = document.getElementById('lightbox-lighting');
    const lightboxViewDetailsLink = document.getElementById('lightbox-view-details-link');

    function openLightbox(item) {
        if (!lightboxModal) return;

        lightboxImg.src = item.coverImage;
        lightboxImg.alt = item.title;
        lightboxCategory.textContent = item.categoryLabel;
        lightboxTitle.textContent = item.title;
        lightboxDesc.textContent = item.story || item.shortDesc;
        if (lightboxVenue) lightboxVenue.textContent = item.venueContext || "The Binge Town (Ahmedabad)";
        lightboxLocation.textContent = item.location;
        lightboxGear.textContent = item.cameraGear;
        lightboxLighting.textContent = item.lighting;
        if (lightboxViewDetailsLink) {
            lightboxViewDetailsLink.href = `project.html?id=${item.id}`;
        }

        lightboxModal.classList.add('open');
        document.body.style.overflow = 'hidden';
        refreshIcons();
    }

    function closeLightbox() {
        if (lightboxModal) {
            lightboxModal.classList.remove('open');
            document.body.style.overflow = '';
        }
    }

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox);
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeLightbox();
            closeApiModal();
            closeMobileMenu();
        }
    });

    /* ==========================================================================
       CLIENT REVIEWS (EDITORIAL TESTIMONIALS)
       ========================================================================== */
    const reviewsContainer = document.getElementById('reviews-container');

    function renderReviews() {
        if (!reviewsContainer || typeof clientReviews === 'undefined') return;

        reviewsContainer.innerHTML = '';

        clientReviews.forEach(review => {
            const card = document.createElement('div');
            card.className = 'review-card-editorial';

            const starsHTML = Array(review.stars).fill('<i data-lucide="star" style="width: 14px; fill: #f59e0b;"></i>').join('');

            card.innerHTML = `
                <div>
                    <div class="review-header">
                        <div class="review-stars">
                            ${starsHTML}
                        </div>
                        <div class="review-google-badge">
                            <i data-lucide="check-circle-2" style="width: 13px; color: #10b981;"></i>
                            <span>${review.badge}</span>
                        </div>
                    </div>

                    <p class="review-quote">
                        "${review.text}"
                    </p>

                    ${review.image ? `
                        <div style="margin-bottom: 20px; border-radius: 8px; overflow: hidden; border: 1px solid var(--border-hairline);">
                            <img src="${review.image}" alt="Review capture by ${review.name}" style="width: 100%; height: 160px; object-fit: cover;">
                        </div>
                    ` : ''}
                </div>

                <div class="review-author-wrap">
                    <div class="author-meta">
                        <div class="author-avatar" style="background: ${review.avatarBg};">
                            ${review.avatar}
                        </div>
                        <div>
                            <h4 class="author-name">${review.name}</h4>
                            <span class="author-service">${review.service}</span>
                        </div>
                    </div>
                    <a href="${review.link}" target="_blank" class="review-link-external" aria-label="Verify on Google Maps" title="Verify on Google Maps">
                        <i data-lucide="external-link" style="width: 16px;"></i>
                    </a>
                </div>
            `;

            reviewsContainer.appendChild(card);
        });

        refreshIcons();
    }

    renderReviews();

    /* ==========================================================================
       THE LEARNING FRAME (EXPERIMENTS & GROWTH)
       ========================================================================== */
    const learningStack = document.getElementById('learning-stack');

    function renderLearningFrame() {
        if (!learningStack || typeof learningExperiments === 'undefined') return;

        learningStack.innerHTML = '';

        learningExperiments.forEach(exp => {
            const row = document.createElement('div');
            row.className = 'experiment-row-card';

            const takeawaysHTML = exp.keyLearnings.map(learning => `
                <div class="exp-takeaway-item">
                    <i data-lucide="arrow-right"></i>
                    <span>${learning}</span>
                </div>
            `).join('');

            row.innerHTML = `
                <div>
                    <span class="exp-frame-tag">${exp.number} // ${exp.category}</span>
                    <h3 class="exp-frame-title">${exp.title}</h3>
                    <p class="exp-frame-summary">${exp.summary}</p>
                    
                    <div class="exp-takeaway-pills">
                        ${takeawaysHTML}
                    </div>
                </div>

                <div>
                    <div class="before-after-container">
                        <img src="${exp.beforeAfter.afterImage}" alt="${exp.beforeAfter.title}">
                        <span class="ba-badge left">Observation Frame</span>
                        <span class="ba-badge right">Graded Result</span>
                    </div>
                    <p class="font-mono text-muted" style="font-size: 0.72rem; margin-top: 10px; text-align: center;">
                        ${exp.beforeAfter.note}
                    </p>
                </div>
            `;

            learningStack.appendChild(row);
        });

        refreshIcons();
    }

    renderLearningFrame();

    /* ==========================================================================
       AI PHOTOGRAPHY MENTOR (APERTURE AI)
       ========================================================================== */
    const scenarioList = document.getElementById('scenario-selector-list');
    const mentorAperture = document.getElementById('mentor-aperture');
    const mentorShutter = document.getElementById('mentor-shutter');
    const mentorIso = document.getElementById('mentor-iso');
    const mentorAdvice = document.getElementById('mentor-advice');
    const mentorChallenge = document.getElementById('mentor-challenge');

    function renderAiMentor() {
        if (!scenarioList || typeof aiMentorPresets === 'undefined') return;

        scenarioList.innerHTML = '';

        aiMentorPresets.scenarios.forEach((sc, index) => {
            const btn = document.createElement('button');
            btn.className = `scenario-card-btn ${index === 0 ? 'active' : ''}`;
            btn.setAttribute('data-scenario-id', sc.id);

            btn.innerHTML = `
                <h4 class="scenario-btn-title">${sc.title}</h4>
                <p class="scenario-btn-desc">${sc.description}</p>
            `;

            btn.addEventListener('click', () => {
                document.querySelectorAll('.scenario-card-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                updateMentorOutput(sc);
            });

            scenarioList.appendChild(btn);
        });

        // Set initial output
        if (aiMentorPresets.scenarios.length > 0) {
            updateMentorOutput(aiMentorPresets.scenarios[0]);
        }
    }

    function updateMentorOutput(scenario) {
        if (!scenario || !scenario.recommendations) return;
        const rec = scenario.recommendations;

        if (mentorAperture) mentorAperture.textContent = rec.aperture;
        if (mentorShutter) mentorShutter.textContent = rec.shutter;
        if (mentorIso) mentorIso.textContent = rec.iso;
        if (mentorAdvice) mentorAdvice.textContent = rec.compositionTip;
        if (mentorChallenge) mentorChallenge.textContent = `"${rec.challengePrompt}"`;
    }

    renderAiMentor();

    /* ==========================================================================
       MODULAR API CONFIGURATION MODAL
       ========================================================================== */
    const btnApiConfig = document.getElementById('btn-api-config');
    const apiModal = document.getElementById('api-modal');
    const apiModalClose = document.getElementById('api-modal-close');
    const apiModalOverlay = document.getElementById('api-modal-overlay');
    const btnSaveApiKey = document.getElementById('btn-save-api-key');
    const btnClearApiKey = document.getElementById('btn-clear-api-key');
    const aiApiKeyInput = document.getElementById('ai-api-key-input');
    const apiSaveStatus = document.getElementById('api-save-status');

    function openApiModal() {
        if (apiModal) {
            const savedKey = localStorage.getItem('parth_photography_ai_key') || '';
            if (aiApiKeyInput) aiApiKeyInput.value = savedKey ? '••••••••••••••••' : '';
            if (apiSaveStatus) {
                apiSaveStatus.textContent = savedKey 
                    ? 'Active API key detected in LocalStorage.' 
                    : 'No external API key currently configured.';
            }
            apiModal.classList.add('open');
            document.body.style.overflow = 'hidden';
        }
    }

    function closeApiModal() {
        if (apiModal) {
            apiModal.classList.remove('open');
            document.body.style.overflow = '';
        }
    }

    if (btnApiConfig) btnApiConfig.addEventListener('click', openApiModal);
    if (apiModalClose) apiModalClose.addEventListener('click', closeApiModal);
    if (apiModalOverlay) apiModalOverlay.addEventListener('click', closeApiModal);

    if (btnSaveApiKey && aiApiKeyInput) {
        btnSaveApiKey.addEventListener('click', () => {
            const rawKey = aiApiKeyInput.value.trim();
            if (rawKey && !rawKey.includes('•••')) {
                localStorage.setItem('parth_photography_ai_key', rawKey);
                if (apiSaveStatus) {
                    apiSaveStatus.textContent = 'API Key saved successfully! Live photography analysis enabled.';
                    apiSaveStatus.style.color = 'var(--accent-gold)';
                }
            } else if (!rawKey) {
                if (apiSaveStatus) apiSaveStatus.textContent = 'Please paste a valid API key.';
            }
        });
    }

    if (btnClearApiKey) {
        btnClearApiKey.addEventListener('click', () => {
            localStorage.removeItem('parth_photography_ai_key');
            if (aiApiKeyInput) aiApiKeyInput.value = '';
            if (apiSaveStatus) {
                apiSaveStatus.textContent = 'API key removed. Running on client simulator.';
                apiSaveStatus.style.color = 'var(--text-muted)';
            }
        });
    }

    /* ==========================================================================
       BOOKING INTENT CHIPS (HICK'S LAW - REDUCING COGNITIVE FRICTION)
       ========================================================================== */
    const intentChips = document.querySelectorAll('.intent-chip');
    const contactTypeSelect = document.getElementById('contact-type');
    const contactMessageTextarea = document.getElementById('contact-message');

    const intentPresets = {
        "Birthday Celebration Shoot": "Hi Parth! I would love to book you for an upcoming Birthday celebration shoot at The Binge Town. Looking for cake-cutting captures and guest party photos.",
        "Anniversary / Date Night Shoot": "Hi Parth! I would like to book a private anniversary/date night celebration shoot at The Binge Town. Looking for romantic ambient photography and candid moments.",
        "Private Theater Room Shoot": "Hi Parth! I am looking for ambient photography inside The Binge Town themed private theaters (Noir / Aurum / Ruby / Topaz / Garnet).",
        "Creative Portrait Session": "Hi Parth! I am interested in a creative low-light portrait session with dramatic shadows and cinematic mood."
    };

    intentChips.forEach(chip => {
        chip.addEventListener('click', () => {
            intentChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            const intent = chip.getAttribute('data-intent');

            if (contactTypeSelect) {
                if (intent.includes('Birthday') || intent.includes('Anniversary')) {
                    contactTypeSelect.value = "Celebration / Event Shoot";
                } else if (intent.includes('Room') || intent.includes('Theater')) {
                    contactTypeSelect.value = "Low-Light / Ambient Venue Shoot";
                } else if (intent.includes('Portrait')) {
                    contactTypeSelect.value = "Portrait Photography";
                }
            }

            if (contactMessageTextarea && intentPresets[intent]) {
                contactMessageTextarea.value = intentPresets[intent];
            }
        });
    });

    /* ==========================================================================
       CONTACT FORM SUBMIT HANDLER
       ========================================================================== */
    const contactForm = document.getElementById('photography-contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('contact-name').value.trim();
            const email = document.getElementById('contact-email-input').value.trim();
            const service = document.getElementById('contact-type').value;
            const message = document.getElementById('contact-message').value.trim();

            const waText = encodeURIComponent(
                `Hi Parth! My name is ${name} (${email}). I would like to book or discuss: ${service}.\n\nDetails: ${message}`
            );
            const waUrl = `https://wa.me/919428528001?text=${waText}`;

            // Provide immediate option to open in WhatsApp
            const confirmed = confirm(
                `Thank you ${name}! Would you like to send this inquiry directly to Parth's WhatsApp now?`
            );
            if (confirmed) {
                window.open(waUrl, '_blank');
            } else {
                alert(`Thank you ${name}. Your message has been prepared! You can reach out directly via WhatsApp (+91 94285 28001) or Email (damorparth855@gmail.com).`);
            }
            contactForm.reset();
        });
    }
});
