/**
 * Parth Damor — Shoot Detail Page Loader
 */

document.addEventListener('DOMContentLoaded', () => {
    function refreshIcons() {
        if (window.lucide) {
            window.lucide.createIcons();
        }
    }
    refreshIcons();

    if (typeof shootsData === 'undefined') {
        window.location.href = 'index.html';
        return;
    }

    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    const item = shootsData.find(s => s.id === id) || shootsData[0];

    document.title = `${item.title} | Parth Damor`;

    const mediaCard = document.getElementById('detail-media-card');
    if (mediaCard) {
        mediaCard.innerHTML = '';
        if (item.reel) {
            const video = document.createElement('video');
            video.src = item.reel;
            video.poster = item.image;
            video.controls = true;
            video.autoplay = true;
            video.playsInline = true;
            video.loop = true;
            mediaCard.appendChild(video);
        } else {
            const img = document.createElement('img');
            img.src = item.image;
            img.alt = item.title;
            mediaCard.appendChild(img);
        }
    }

    const occasionEl = document.getElementById('detail-occasion');
    const titleEl = document.getElementById('detail-title');
    const noteEl = document.getElementById('detail-note');
    const locEl = document.getElementById('detail-location');
    const fmtEl = document.getElementById('detail-format');
    const gearEl = document.getElementById('detail-gear');
    const waBtn = document.getElementById('detail-whatsapp-btn');

    if (occasionEl) occasionEl.textContent = item.occasion;
    if (titleEl) titleEl.textContent = item.title;
    if (noteEl) noteEl.textContent = item.note;
    if (locEl) locEl.textContent = item.location;
    if (fmtEl) fmtEl.textContent = item.duration;
    if (gearEl) gearEl.textContent = item.shotOn;

    if (waBtn) {
        const msg = encodeURIComponent(`Hi Parth, I liked your "${item.title}" shoot and want to book something similar.`);
        waBtn.href = `https://wa.me/919428528001?text=${msg}`;
    }

    const moreGrid = document.getElementById('more-shoots-grid');
    if (moreGrid) {
        const others = shootsData.filter(s => s.id !== item.id).slice(0, 4);
        moreGrid.innerHTML = '';

        others.forEach(s => {
            const card = document.createElement('a');
            card.href = `project.html?id=${s.id}`;
            card.className = 'work-card';
            const badgeIcon = s.reel ? 'play' : 'camera';

            card.innerHTML = `
                <div class="work-thumb">
                    <img src="${s.image}" alt="${s.title}" loading="lazy">
                    <span class="reel-pill">
                        <i data-lucide="${badgeIcon}" class="icon"></i>
                        <span class="tabular">${s.duration}</span>
                    </span>
                </div>
                <div class="work-body">
                    <h3 class="work-title">${s.title}</h3>
                    <div class="work-meta-row">
                        <span>${s.occasion}</span>
                        <span class="work-duration tabular">${s.shotOn}</span>
                    </div>
                </div>
            `;
            moreGrid.appendChild(card);
        });
    }

    refreshIcons();
});
