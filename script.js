const PAGE_META = {
  home: {
    en: {
      title: 'Nick Shubin — English Tutor | MSU Alumnus | 6+ Years Experience',
      description: 'Nick Shubin — Professional English Tutor with 6+ years of experience. MSU Alumnus, TESOL & C2 certified. Specialist in speaking fluency, IELTS (7.5), and ЕГЭ/ОГЭ (88–90) preparation.'
    },
    ru: {
      title: 'Николай Шубин — Преподаватель английского | Выпускник МГУ | Опыт 6+ лет',
      description: 'Николай Шубин — преподаватель английского языка с опытом более 6 лет. Выпускник МГУ, сертификаты TESOL и C2. Разговорная практика, IELTS (7.5), ЕГЭ и ОГЭ (88–90).'
    }
  },
  terms: {
    en: {
      title: 'Terms and Conditions — Nick Shubin',
      description: 'Terms and Conditions (Public Offer Agreement) — Nick Shubin English Tutoring'
    },
    ru: {
      title: 'Публичная оферта — Николай Шубин',
      description: 'Публичная оферта на заключение договора оказания услуг по обучению английскому языку'
    }
  }
};

function setupGalleryToggle(containerId, enButtonId, ruButtonId, enExpandText, enCollapseText, ruExpandText, ruCollapseText) {
  const container = document.getElementById(containerId);
  const btnEn = document.getElementById(enButtonId);
  const btnRu = document.getElementById(ruButtonId);

  if (!container || !btnEn || !btnRu) return;

  function toggle() {
    container.classList.toggle('expanded');
    const isExpanded = container.classList.contains('expanded');

    btnEn.textContent = isExpanded ? enCollapseText : enExpandText;
    btnRu.textContent = isExpanded ? ruCollapseText : ruExpandText;
    btnEn.setAttribute('aria-expanded', String(isExpanded));
    btnRu.setAttribute('aria-expanded', String(isExpanded));

    if (!isExpanded) {
      container.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  btnEn.addEventListener('click', toggle);
  btnRu.addEventListener('click', toggle);
}

function setLang(lang) {
  const safeLang = lang === 'ru' ? 'ru' : 'en';
  try {
    localStorage.setItem('site_lang', safeLang);
  } catch (_) {
    // Ignore storage errors in restricted browsing modes
  }

  document.querySelectorAll('.en, .ru').forEach(el => {
    el.hidden = !el.classList.contains(safeLang);
  });

  document.querySelectorAll('.lang-btn').forEach(btn => {
    const isActive = btn.getAttribute('data-lang') === safeLang;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });

  // Update localized input placeholders
  document.querySelectorAll('[data-en-placeholder][data-ru-placeholder]').forEach(field => {
    field.placeholder = field.getAttribute(`data-${safeLang}-placeholder`) || '';
  });

  // Update <html lang>, <title>, and <meta name="description">
  document.documentElement.lang = safeLang;
  const pageKey = document.querySelector('.terms-card') ? 'terms' : 'home';
  const meta = PAGE_META[pageKey][safeLang];
  if (meta) {
    document.title = meta.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', meta.description);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  // === LANGUAGE TOGGLE ===
  let savedLang = 'en';
  try {
    savedLang = localStorage.getItem('site_lang') || 'en';
  } catch (_) {
    savedLang = 'en';
  }
  setLang(savedLang);

  document.querySelectorAll('.lang-btn').forEach(button => {
    button.addEventListener('click', () => {
      setLang(button.getAttribute('data-lang'));
    });
  });

  // === LESSON STEPS CAROUSEL ===
  const stepsTrack = document.getElementById('steps-track');
  const stepDots = document.querySelectorAll('.step-dot');
  const stepCards = document.querySelectorAll('.step-card');
  const prevBtn = document.getElementById('steps-prev');
  const nextBtn = document.getElementById('steps-next');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (stepsTrack && stepCards.length) {
    let currentStep = 0;
    let stepAutoplay = null;

    function setActive(index) {
      currentStep = index;
      stepCards.forEach((c, i) => c.classList.toggle('active', i === index));
      stepDots.forEach((d, i) => {
        d.classList.toggle('active', i === index);
        if (i === index) {
          d.setAttribute('aria-current', 'true');
        } else {
          d.removeAttribute('aria-current');
        }
      });
    }

    function goToStep(index) {
      const wrapped = (index + stepCards.length) % stepCards.length;
      stepsTrack.scrollTo({
        left: stepCards[wrapped].offsetLeft,
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });
      setActive(wrapped);
    }

    function stopAutoplay() {
      if (stepAutoplay) {
        clearInterval(stepAutoplay);
        stepAutoplay = null;
      }
    }

    function resetAutoplay() {
      stopAutoplay();
      if (prefersReducedMotion) return;
      stepAutoplay = setInterval(() => {
        goToStep(currentStep + 1);
      }, 5500);
    }

    stepDots.forEach(dot => {
      dot.addEventListener('click', () => {
        goToStep(Number(dot.dataset.step));
        resetAutoplay();
      });
    });

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        goToStep(currentStep - 1);
        resetAutoplay();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        goToStep(currentStep + 1);
        resetAutoplay();
      });
    }

    stepsTrack.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goToStep(currentStep - 1);
        resetAutoplay();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goToStep(currentStep + 1);
        resetAutoplay();
      }
    });

    resetAutoplay();
    stepsTrack.addEventListener('mouseenter', stopAutoplay);
    stepsTrack.addEventListener('mouseleave', resetAutoplay);
    stepsTrack.addEventListener('focusin', stopAutoplay);
    stepsTrack.addEventListener('focusout', resetAutoplay);

    let scrollSyncTimeout;
    stepsTrack.addEventListener('scroll', () => {
      stopAutoplay();
      clearTimeout(scrollSyncTimeout);
      scrollSyncTimeout = setTimeout(() => {
        if (!stepsTrack.clientWidth) return;
        const index = Math.round(stepsTrack.scrollLeft / stepsTrack.clientWidth);
        setActive(Math.max(0, Math.min(index, stepCards.length - 1)));
        resetAutoplay();
      }, 120);
    }, { passive: true });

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

  // === GALLERY EXPANSION ===
  setupGalleryToggle(
    'achievement-gallery',
    'toggle-gallery-btn', 'toggle-gallery-btn-ru',
    'View All Proof', 'Hide Results',
    'Показать доказательства', 'Свернуть'
  );

  setupGalleryToggle(
    'diploma-gallery',
    'toggle-diploma-btn', 'toggle-diploma-btn-ru',
    'View All Credentials', 'Hide Credentials',
    'Показать все дипломы', 'Скрыть дипломы'
  );

  // === LIGHTBOX (guarded so terms.html never errors) ===
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxBackdrop = lightbox ? lightbox.querySelector('.lightbox-backdrop') : null;

  if (lightbox && lightboxImg && lightboxClose && lightboxBackdrop) {
    let lastTrigger = null;

    function openLightbox(trigger) {
      const img = trigger.querySelector('img');
      if (!img) return;
      lastTrigger = trigger;
      lightboxImg.src = img.currentSrc || img.src;
      lightboxImg.alt = img.alt;
      const slide = trigger.closest('.achievement-slide');
      const caption = slide
        ? Array.from(slide.querySelectorAll('.achievement-caption')).find(p => !p.hidden)
        : null;
      lightboxCaption.textContent = caption ? caption.textContent : '';
      lightbox.hidden = false;
      lightbox.classList.add('open');
      document.body.classList.add('lightbox-open');
      lightboxClose.focus();
    }

    function closeLightbox() {
      lightbox.classList.remove('open');
      lightbox.hidden = true;
      document.body.classList.remove('lightbox-open');
      if (lastTrigger) {
        lastTrigger.focus();
        lastTrigger = null;
      }
    }

    document.querySelectorAll('.achievement-trigger').forEach(trigger => {
      trigger.addEventListener('click', () => openLightbox(trigger));
    });

    lightboxClose.addEventListener('click', closeLightbox);
    lightboxBackdrop.addEventListener('click', closeLightbox);

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && lightbox.classList.contains('open')) {
        closeLightbox();
      }
    });
  }

  // === NETLIFY CONTACT FORM (AJAX with localized confirmation) ===
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', async e => {
      e.preventDefault();
      const lang = document.documentElement.lang === 'ru' ? 'ru' : 'en';
      const submitButtons = contactForm.querySelectorAll('button[type="submit"]');
      submitButtons.forEach(b => { b.disabled = true; });

      try {
        const formData = new FormData(contactForm);
        const body = new URLSearchParams(formData).toString();
        const res = await fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body
        });

        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        contactForm.reset();
        formStatus.className = 'form-status success';
        formStatus.textContent = lang === 'ru'
          ? 'Спасибо! Сообщение отправлено — я свяжусь с вами в ближайшее время.'
          : 'Thank you! Your message has been sent — I will get back to you soon.';
        formStatus.hidden = false;
      } catch (_) {
        formStatus.className = 'form-status error';
        formStatus.textContent = lang === 'ru'
          ? 'Не удалось отправить форму. Пожалуйста, напишите напрямую в Telegram (@uzmoz).'
          : 'Could not send message. Please reach out directly via Telegram (@uzmoz).';
        formStatus.hidden = false;
      } finally {
        submitButtons.forEach(b => { b.disabled = false; });
      }
    });
  }
});
