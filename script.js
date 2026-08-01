// Reusable function to set up the expandable carousel logic
function setupGalleryToggle(containerId, enButtonId, ruButtonId, enExpandText, enCollapseText, ruExpandText, ruCollapseText) {
    const container = document.getElementById(containerId);
    const btnEn = document.getElementById(enButtonId);
    const btnRu = document.getElementById(ruButtonId);

    if (!container || !btnEn || !btnRu) return;

    function toggle() {
        container.classList.toggle('expanded');
        const isExpanded = container.classList.contains('expanded');
        
        if (isExpanded) {
            btnEn.textContent = enCollapseText;
            btnRu.textContent = ruCollapseText;
        } else {
            btnEn.textContent = enExpandText;
            btnRu.textContent = ruExpandText;
            // Smoothly scroll back to view when collapsing
            container.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }

    btnEn.addEventListener('click', toggle);
    btnRu.addEventListener('click', toggle);
}

document.addEventListener('DOMContentLoaded', () => {
    // === LANGUAGE TOGGLE LOGIC ===
    const savedLang = localStorage.getItem('site_lang') || 'en';
    setLang(savedLang);

    document.querySelectorAll('.lang-btn').forEach(button => {
        button.addEventListener('click', () => {
            const lang = button.getAttribute('data-lang');
            setLang(lang);
        });
    });

    // === LESSON STEPS CAROUSEL ===
    const stepsTrack = document.getElementById('steps-track');
    const stepDots = document.querySelectorAll('.step-dot');
    const stepCards = document.querySelectorAll('.step-card');
    let currentStep = 0;
    let stepAutoplay;

    function setActive(index) {
        currentStep = index;
        stepCards.forEach(c => c.classList.remove('active'));
        stepDots.forEach(d => d.classList.remove('active'));
        stepCards[index].classList.add('active');
        stepDots[index].classList.add('active');
    }

    function goToStep(index) {
        stepsTrack.scrollTo({ left: stepCards[index].offsetLeft, behavior: 'smooth' });
        setActive(index);
    }

    stepDots.forEach(dot => {
        dot.addEventListener('click', () => {
            goToStep(Number(dot.dataset.step));
            resetAutoplay();
        });
    });

    function resetAutoplay() {
        clearInterval(stepAutoplay);
        stepAutoplay = setInterval(() => {
            goToStep((currentStep + 1) % stepCards.length);
        }, 5000);
    }

    if (stepsTrack && stepCards.length) {
        resetAutoplay();
        // Pause on hover
        stepsTrack.addEventListener('mouseenter', () => clearInterval(stepAutoplay));
        stepsTrack.addEventListener('mouseleave', resetAutoplay);

        // Keep dots/active card in sync with manual scrolling (touch, trackpad, drag)
        let scrollSyncTimeout;
        stepsTrack.addEventListener('scroll', () => {
            clearInterval(stepAutoplay);
            clearTimeout(scrollSyncTimeout);
            scrollSyncTimeout = setTimeout(() => {
                const index = Math.round(stepsTrack.scrollLeft / stepsTrack.clientWidth);
                setActive(Math.max(0, Math.min(index, stepCards.length - 1)));
                resetAutoplay();
            }, 120);
        }, { passive: true });

        // Click-and-drag scrolling for desktop mouse users
        let isDragging = false;
        let dragStartX = 0;
        let dragStartScrollLeft = 0;

        stepsTrack.addEventListener('mousedown', e => {
            isDragging = true;
            stepsTrack.classList.add('dragging');
            dragStartX = e.pageX;
            dragStartScrollLeft = stepsTrack.scrollLeft;
        });

        window.addEventListener('mousemove', e => {
            if (!isDragging) return;
            e.preventDefault();
            stepsTrack.scrollLeft = dragStartScrollLeft - (e.pageX - dragStartX);
        });

        window.addEventListener('mouseup', () => {
            if (!isDragging) return;
            isDragging = false;
            stepsTrack.classList.remove('dragging');
        });
    }

    // === GALLERY EXPANSION SETUP ===

    // Student Results Gallery
    setupGalleryToggle(
        'achievement-gallery',
        'toggle-gallery-btn', 'toggle-gallery-btn-ru',
        'View All Proof', 'Hide Results',
        'Показать доказательства', 'Свернуть'
    );

    // Education/Diploma Gallery
    setupGalleryToggle(
        'diploma-gallery',
        'toggle-diploma-btn', 'toggle-diploma-btn-ru',
        'View All Credentials', 'Hide Credentials',
        'Показать все дипломы', 'Скрыть дипломы'
    );

    // === LIGHTBOX ===
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxBackdrop = lightbox.querySelector('.lightbox-backdrop');

    function openLightbox(img) {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        const slide = img.closest('.achievement-slide');
        const caption = slide
            ? Array.from(slide.querySelectorAll('.achievement-caption')).find(p => !p.hidden)
            : null;
        lightboxCaption.textContent = caption ? caption.textContent : '';
        lightbox.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightbox.classList.remove('open');
        document.body.style.overflow = '';
    }

    document.querySelectorAll('.achievement-img').forEach(img => {
        img.addEventListener('click', () => openLightbox(img));
    });

    lightboxClose.addEventListener('click', closeLightbox);
    lightboxBackdrop.addEventListener('click', closeLightbox);

    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && lightbox.classList.contains('open')) {
            closeLightbox();
        }
    });
});

function setLang(lang) {
    localStorage.setItem('site_lang', lang);

    document.querySelectorAll('.en, .ru').forEach(e => {
        if (e.classList.contains(lang)) {
            e.hidden = false;
        } else {
            e.hidden = true;
        }
    });
    
    document.querySelectorAll('.lang-btn').forEach(b => {
        b.classList.toggle('active', b.getAttribute('data-lang') === lang);
    });

    // Update HTML lang attribute for accessibility/SEO
    document.documentElement.lang = lang;
}
