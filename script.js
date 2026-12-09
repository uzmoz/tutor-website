const PAGE_META = {
  home: {
    en: {
      title: 'Nick Shubin — Online English Tutor | Speaking, IELTS & ЕГЭ',
      description: '1-on-1 online English lessons for teens and adults. Speaking fluency, IELTS (up to 7.5), ЕГЭ/ОГЭ (88–90), and job interviews. MSU grad, TESOL & C2. Free trial.'
    },
    ru: {
      title: 'Николай Шубин — Репетитор английского онлайн | IELTS и ЕГЭ',
      description: 'Индивидуальные уроки английского онлайн: разговорная речь, IELTS (до 7.5), ЕГЭ/ОГЭ (88–90) и собеседования. Выпускник МГУ, TESOL, C2. Пробный урок бесплатно.'
    }
  },
  terms: {
    en: {
      title: 'Terms and Conditions — Nick Shubin',
      description: 'Public Offer Agreement (Terms and Conditions) — Nick Shubin Online English Tutoring'
    },
    ru: {
      title: 'Публичная оферта — Николай Шубин',
      description: 'Публичная оферта на оказание информационно-консультационных услуг по английскому языку'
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
  const formStatus = document.getElementById('form-status');
  if (formStatus) formStatus.hidden = true;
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
  if (location.hash === '#privacy-ru') savedLang = 'ru';
  else if (location.hash === '#privacy-en') savedLang = 'en';
  setLang(savedLang);
  if (location.hash) {
    const hashTarget = document.getElementById(location.hash.slice(1));
    if (hashTarget) hashTarget.scrollIntoView();
  }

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

  // === POSH BRITISH MODE EASTER EGG ===
  const heroPhoto = document.getElementById('hero-photo');
  const poshToast = document.getElementById('posh-toast');
  const poshExitBtn = document.getElementById('posh-exit-btn');

  if (heroPhoto && poshToast && poshExitBtn) {
    const poshEntries = [
      // Hero
      { el: document.querySelector('.hero .badge.en'), posh: '6+ Years Experience • MSU Alumnus • Tea Enthusiast 🫖' },
      { el: document.querySelector('.hero .badge.ru'), posh: '6+ лет опыта • Выпускник МГУ • Ценитель файф-о-клока 🫖' },
      { el: document.querySelector('.hero h1 .en'), html: true, posh: 'Master <span class="gradient-text">the King’s English</span> with a Splendid Chap' },
      { el: document.querySelector('.hero h1 .ru'), html: true, posh: 'Освойте <span class="gradient-text">королевский английский</span>, милостивый государь' },
      { el: document.querySelector('.hero .lead.en'), posh: 'Bespoke online tuition for discerning teens and adults. Jolly good pronunciation, smashing IELTS scores, and rather brilliant career prospects.' },
      { el: document.querySelector('.hero .lead.ru'), posh: 'Изысканные онлайн-уроки для подростков и взрослых. Безупречный акцент, блестящий IELTS и весьма достойный карьерный взлёт.' },
      { el: document.querySelector('#hero-cta-en .cta-label'), posh: 'Fancy a Free Trial, Old Sport?' },
      { el: document.querySelector('#hero-cta-ru .cta-label'), posh: 'Отведать пробный урок' },
      // Feature cards
      ...[
        'Banish awkward silences over a proper chinwag. We focus on effortless conversation and sounding utterly authentic, old bean.',
        'Top-drawer results: IELTS scores up to 7.5, plus first-rate preparation for ЕГЭ and ОГЭ (a rather splendid 88–90 average).',
        'Dashing preparation for job interviews, international boardrooms, and terribly sophisticated business correspondence.'
      ].map((posh, i) => ({ el: document.querySelectorAll('.feature-card p.en')[i], posh })),
      ...[
        'Преодолеем языковой барьер за светской беседой. Учимся изъясняться естественно, изящно и без тени смущения.',
        'Результаты высшего разбора: IELTS до 7.5, а также блестящая подготовка к ЕГЭ и ОГЭ на достойнейшие 88–90 баллов.',
        'Безупречная подготовка к собеседованиям, международным переговорам и светскому деловому общению на английском.'
      ].map((posh, i) => ({ el: document.querySelectorAll('.feature-card p.ru')[i], posh })),
      // How Lessons Work intro & 5 steps
      { el: document.querySelector('#how-it-works .section-lead.en'), posh: 'Every lesson follows a time-honoured structure rooted in finest ESL traditions — crisp, focused, and jolly effective.' },
      { el: document.querySelector('#how-it-works .section-lead.ru'), posh: 'Каждый урок выстроен по благородной и проверенной методике — чётко, со вкусом и с весьма ощутимым прогрессом.' },
      ...[
        'A brisk spot of conversation to warm up the vocal cords. We revisit favourite phrases from last time so nothing slips the mind.',
        'A concise mini-lecture on one tidy grammar point or skill. Crystal-clear examples from real life — none of that dreary textbook waffle.',
        'You put your shiny new English to work in lively discussions and role-plays. Blunders are most welcome — that’s how true poise is forged.',
        'Tactful, real-time refinements to your grammar, pronunciation, and phrasing, paired with tidy notes to peruse over tea.',
        'We toast your progress, set a charming mini-goal for the week, and chart our next chapter — splendid momentum every single time.'
      ].map((posh, i) => ({ el: document.querySelectorAll('.step-card p.en')[i], posh })),
      ...[
        'Непринуждённая светская разминка для пробуждения речи. Вспоминаем изящные обороты прошлого урока, дабы ничего не запамятовать.',
        'Изящный мини-урок по одной грамматической тонкости. Ясные примеры из жизни — без утомительной книжной скуки.',
        'Применяете изученное в живых дискуссиях и ролевых сценах. Ошибки ничуть не зазорны — именно так рождается подлинная беглость.',
        'Деликатные правки грамматики, произношения и слога в реальном времени, а также аккуратные заметки к вечернему чаю.',
        'Отмечаем ваши успехи, намечаем изящную цель на неделю и планируем следующий шаг — с достоинством и вдохновением.'
      ].map((posh, i) => ({ el: document.querySelectorAll('.step-card p.ru')[i], posh })),
      // Methodology
      { el: document.querySelector('.glass-panel p.en'), html: true, posh: 'I am a proud alumnus of <strong>Moscow State University</strong> (Area Studies, UK specialisation — naturally!) with over 6 years of tutoring experience. Expect a warm, civilised atmosphere where mistakes are merely stepping stones to brilliance.' },
      { el: document.querySelector('.glass-panel p.ru'), html: true, posh: 'Я с честью окончил <strong>МГУ им. М.В. Ломоносова</strong> («Зарубежное регионоведение», специализация: Великобритания — разумеется!). За 6 лет практики я создал уютную и благородную атмосферу для уверенного роста.' },
      // Credentials subtitle
      { el: document.querySelector('#credentials .section-lead.en'), posh: 'Impeccable academic pedigree and international parchment confirming the very finest standard of instruction.' },
      { el: document.querySelector('#credentials .section-lead.ru'), posh: 'Безупречная академическая родословная и международные грамоты, подтверждающие высочайший уровень преподавания.' },
      // Footer heading
      { el: document.querySelector('.footer h2.en'), posh: 'Splendid! Shall we begin?' },
      { el: document.querySelector('.footer h2.ru'), posh: 'Великолепно! Не пора ли приступить?' }
    ].filter(entry => entry.el);

    poshEntries.forEach(entry => {
      entry.original = entry.html ? entry.el.innerHTML : entry.el.textContent;
    });

    let isPosh = false;

    function setPoshMode(enabled) {
      isPosh = enabled;
      document.body.classList.toggle('posh-mode', enabled);
      poshToast.hidden = !enabled;

      poshEntries.forEach(entry => {
        const value = enabled ? entry.posh : entry.original;
        if (entry.html) {
          entry.el.innerHTML = value;
        } else {
          entry.el.textContent = value;
        }
      });

      if (enabled) {
        console.log('🇬🇧 Splendid! Posh British Mode activated. Put the kettle on!');
      }
    }

    // Trigger 1: Click hero photo 5 times within 3 seconds
    let photoClicks = 0;
    let photoClickTimer = null;
    heroPhoto.addEventListener('click', () => {
      photoClicks += 1;
      clearTimeout(photoClickTimer);
      if (photoClicks >= 5) {
        photoClicks = 0;
        setPoshMode(!isPosh);
      } else {
        photoClickTimer = setTimeout(() => {
          photoClicks = 0;
        }, 3000);
      }
    });

    // Trigger 2: Type "british" anywhere outside form inputs
    const secretWord = 'british';
    let typedBuffer = '';
    document.addEventListener('keydown', e => {
      const target = e.target;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key.length !== 1) return;
      typedBuffer = (typedBuffer + e.key.toLowerCase()).slice(-secretWord.length);
      if (typedBuffer === secretWord) {
        typedBuffer = '';
        setPoshMode(!isPosh);
      }
    });

    poshExitBtn.addEventListener('click', () => setPoshMode(false));

    // Mysterious teacup hint toggle (for mobile tap & keyboard users)
    const hintWrap = document.getElementById('easter-hint-wrap');
    const hintBtn = document.getElementById('easter-hint-btn');
    if (hintWrap && hintBtn) {
      function closeHint() {
        hintWrap.classList.remove('open');
        hintBtn.setAttribute('aria-expanded', 'false');
      }

      hintBtn.addEventListener('click', e => {
        e.stopPropagation();
        if (hintWrap.classList.contains('open')) {
          closeHint();
        } else {
          hintWrap.classList.add('open');
          hintBtn.setAttribute('aria-expanded', 'true');
        }
      });
      document.addEventListener('click', e => {
        if (hintWrap.classList.contains('open') && !hintWrap.contains(e.target)) closeHint();
      });
      document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && hintWrap.classList.contains('open')) {
          closeHint();
        }
      });
    }
  }
});
