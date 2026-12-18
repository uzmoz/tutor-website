(() => {
  const STORAGE_KEY = 'esl_checker_students_v1';
  const CODE_KEY = 'esl_checker_invite_code';

  const I18N = {
    en: {
      navHome: 'Main site',
      navTerms: 'Terms',
      footerNote: 'Student error logs stay in your browser only',
      kicker: 'Teacher tool · Russian-L1 ESL',
      title: 'Homework checker',
      subtitle: "Drop a student's text, photo, or PDF. Get the top 2–3 priority errors, self-correction hints without rewrites, a 3-lesson spiral, and a printable A4 student sheet.",
      labelStudent: 'Student',
      btnAddStudent: 'Add',
      btnSave: 'Save',
      btnCancel: 'Cancel',
      labelExam: 'Level or exam',
      labelMode: 'Output depth',
      modeFull: 'Full (rubric + 3-lesson spiral + warm-up)',
      modeCompact: 'Compact (short A1-A2 homework)',
      labelCode: 'Invite code (live API)',
      labelText: 'Student work',
      btnSample: 'Load sample B1 homework',
      labelFile: 'Attach photo or PDF',
      dropHint: 'Drop a photo, PDF, or .txt file here, or click to choose',
      btnClear: 'Remove',
      btnCheck: 'Check homework',
      emptyTitle: 'No homework checked yet',
      emptyDesc: "Paste a student's text or load the B1 sample to see the teacher summary, student feedback sheet, and recurring error log.",
      tabTeacher: 'Teacher summary',
      tabStudent: 'Student feedback',
      tabLog: 'Error log',
      hScorecard: 'Scorecard and error triage',
      hSpiral: '3-lesson spiral and warm-up',
      hWarmup: '5-minute warm-up',
      labelAnswers: 'Answers:',
      btnCopy: 'Copy for Telegram',
      btnPdf: 'Save A4 PDF',
      hStrengths: 'What worked well',
      hHints: 'Things to fix yourself',
      btnSaveLog: 'Save to student log',
      btnSavedLog: 'Saved to log',
      btnCopyMd: 'Copy Markdown',
      btnExport: 'Export backup',
      hNewErrors: 'From this submission',
      hSavedHistory: 'Saved history in this browser',
      thCriterion: 'Criterion',
      thBand: 'Band',
      thEvidence: 'Evidence',
      thPattern: 'Pattern',
      thCause: 'Cause',
      thCount: 'Count',
      thNext: 'Next review',
      noRows: 'No rows yet',
      trackedCount: (n) => n ? `${n} tracked error pattern(s) in this browser` : 'No saved errors yet for this student',
      previewBanner: 'Preview mode (no live API connected here): showing sample output. Deploy on Netlify with GEMINI_API_KEY to grade any submission live.',
      attached: (name) => `Attached: ${name}`,
      statusChecking: 'Checking homework...',
      statusDone: 'Done',
      statusSample: 'Sample preview loaded',
      statusCopied: 'Copied to clipboard',
      statusCopyFail: 'Copy failed — select and copy manually',
      statusSaved: (name) => `Saved to ${name}'s browser log`,
      statusNeedInput: 'Paste student text or attach a file first',
      statusTooBig: 'File too large (max 6 MB)',
      statusBadType: 'Unsupported file type. Use JPG, PNG, PDF, or TXT'
    },
    ru: {
      navHome: 'Главная',
      navTerms: 'Оферта',
      footerNote: 'Журнал ошибок хранится только в вашем браузере',
      kicker: 'Инструмент преподавателя · ESL (L1 русский)',
      title: 'Проверка домашек',
      subtitle: 'Вставьте текст, фото или PDF ученика. Получите 2–3 главные ошибки, подсказки для самопроверки без переписывания, план на 3 урока и чистый лист A4 для ученика.',
      labelStudent: 'Ученик',
      btnAddStudent: 'Добавить',
      btnSave: 'Сохранить',
      btnCancel: 'Отмена',
      labelExam: 'Уровень или экзамен',
      labelMode: 'Формат',
      modeFull: 'Полный (рубрика + 3 урока + разминка)',
      modeCompact: 'Компактный (короткая домашка A1–A2)',
      labelCode: 'Код доступа (живой API)',
      labelText: 'Работа ученика',
      btnSample: 'Загрузить пример (B1)',
      labelFile: 'Прикрепить фото или PDF',
      dropHint: 'Перетащите фото, PDF или .txt сюда или нажмите для выбора',
      btnClear: 'Убрать',
      btnCheck: 'Проверить работу',
      emptyTitle: 'Пока ничего не проверено',
      emptyDesc: 'Вставьте текст ученика или загрузите пример B1, чтобы увидеть сводку для учителя, фидбек для ученика и журнал повторяющихся ошибок.',
      tabTeacher: 'Для учителя',
      tabStudent: 'Для ученика',
      tabLog: 'Журнал ошибок',
      hScorecard: 'Оценка и главные ошибки',
      hSpiral: 'Спираль на 3 урока и разминка',
      hWarmup: 'Разминка на 5 минут',
      labelAnswers: 'Ответы:',
      btnCopy: 'Копировать для Telegram',
      btnPdf: 'Сохранить A4 PDF',
      hStrengths: 'Что получилось хорошо',
      hHints: 'Что поправить самостоятельно',
      btnSaveLog: 'Сохранить в журнал',
      btnSavedLog: 'Сохранено в журнал',
      btnCopyMd: 'Копировать Markdown',
      btnExport: 'Экспорт бэкапа',
      hNewErrors: 'Из этой работы',
      hSavedHistory: 'История в этом браузере',
      thCriterion: 'Критерий',
      thBand: 'Уровень',
      thEvidence: 'Комментарий',
      thPattern: 'Ошибка',
      thCause: 'Причина',
      thCount: 'Повторы',
      thNext: 'Когда повторить',
      noRows: 'Записей пока нет',
      trackedCount: (n) => n ? `В журнале браузера: ${n} шт.` : 'Для этого ученика ошибок пока нет',
      previewBanner: 'Режим превью (живой API здесь не подключён): показан пример разбора. Задеплойте на Netlify с GEMINI_API_KEY для проверки любых работ.',
      attached: (name) => `Файл: ${name}`,
      statusChecking: 'Проверяем работу...',
      statusDone: 'Готово',
      statusSample: 'Пример загружен',
      statusCopied: 'Скопировано в буфер',
      statusCopyFail: 'Не удалось скопировать — выделите текст вручную',
      statusSaved: (name) => `Сохранено в журнал (${name})`,
      statusNeedInput: 'Сначала вставьте текст или прикрепите файл',
      statusTooBig: 'Файл слишком большой (макс. 6 МБ)',
      statusBadType: 'Поддерживаются только JPG, PNG, PDF и TXT'
    }
  };

  const SAMPLE_TEXT =
    'Last weekend I have visited my grandmother in Tula and we cooked borscht together. She always cooks very good, so I ate too much. I am knowing her recipes since childhood, but my soup never tastes the same.';

  const SAMPLE_RESULT = {
    inferred_level: 'B1 General English',
    rubric: [
      { criterion: 'Task achievement', band: 'B1', note: 'Clear short story with concrete detail.' },
      { criterion: 'Coherence & cohesion', band: 'B1', note: 'Natural linking with and, so, but.' },
      { criterion: 'Lexical resource', band: 'B1', note: 'Good everyday phrases (never tastes the same).' },
      { criterion: 'Grammar range & accuracy', band: 'A2+', note: 'Three Russian-L1 grammar slips.' }
    ],
    priority_errors: [
      {
        pattern: 'Stative verb know in Continuous',
        quote: 'I am knowing her recipes since childhood',
        cause: 'L1 transfer',
        recurrence: 'Fossilized (3x+)',
        next_review: 'Lesson 1 warm-up'
      },
      {
        pattern: 'Present Perfect with finished past time (last weekend)',
        quote: 'Last weekend I have visited my grandmother',
        cause: 'L1 transfer',
        recurrence: 'Recurring (2x)',
        next_review: 'Lesson 1 warm-up'
      },
      {
        pattern: 'Adjective good instead of adverb well',
        quote: 'She always cooks very good',
        cause: 'L1 transfer',
        recurrence: 'New (1x)',
        next_review: 'Lesson 2 practice'
      }
    ],
    strengths: [
      'Clear past narration in "we cooked borscht together".',
      'Natural verb and adjective choice in "never tastes the same".'
    ],
    hints: [
      {
        quote: 'Last weekend I have visited my grandmother...',
        clue: '"Last weekend" is a finished time. Which tense do we use with finished past times?'
      },
      {
        quote: 'She always cooks very good',
        clue: '"Good" describes a noun; here you are describing how she cooks. What is the adverb form?'
      },
      {
        quote: 'I am knowing her recipes since childhood',
        clue: '"Know" is a stative verb (no -ing), and "since childhood" connects past to now. Which tense fits an unfinished state?'
      }
    ],
    spiral: [
      'Lesson 1 (Noticing & controlled practice): Contrast finished past anchors (yesterday, last weekend) vs. unfinished states with since/for using stative verbs (know, have, like).',
      'Lesson 2 (Guided production): 4-minute speaking task about family traditions using Past Simple, Present Perfect with since/for, and good vs. well.',
      'Lesson 3 (Delayed retrieval): Unprompted 5-sentence recap of the past week with a quick self-check before sending.'
    ],
    warmup_items: [
      'Last summer we _____ (visit) Kazan for three days. [Past Simple vs. Present Perfect]',
      'I _____ (know) my best friend since primary school.',
      'My brother plays the guitar really _____ (good / well).',
      'Spot and fix one mistake: "She has called me two hours ago."'
    ],
    warmup_answers: '1. visited | 2. have known | 3. well | 4. She called me two hours ago.'
  };

  let lang = 'en';
  let students = loadStudents();
  let attachedFile = null;
  let lastResult = null;
  let lastWasDemo = false;
  let savedForCurrentResult = false;

  const $ = (id) => document.getElementById(id);
  const t = (key) => (I18N[lang] || I18N.en)[key];

  function loadStudents() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (parsed && typeof parsed === 'object' && Object.keys(parsed).length) return parsed;
    } catch (_) {}
    return {
      'Demo student (B1)': {
        errors: [
          { pattern: 'Stative verb know in Continuous', cause: 'L1 transfer', count: 2, next_review: 'Lesson 1 warm-up' },
          { pattern: 'Present Perfect with finished past time (last weekend)', cause: 'L1 transfer', count: 1, next_review: 'Lesson 1 warm-up' }
        ]
      }
    };
  }

  function saveStudents() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  }

  function currentStudentName() {
    return $('studentSelect').value;
  }

  function escapeHtml(str) {
    return String(str || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function renderStudentSelect(selectName) {
    const sel = $('studentSelect');
    const names = Object.keys(students);
    sel.innerHTML = names.map((n) => `<option value="${escapeHtml(n)}">${escapeHtml(n)}</option>`).join('');
    if (selectName && students[selectName]) sel.value = selectName;
    updateStudentHint();
    renderSavedHistory();
  }

  function updateStudentHint() {
    const count = students[currentStudentName()]?.errors?.length || 0;
    $('studentHistoryHint').textContent = t('trackedCount')(count);
  }

  function setLang(nextLang) {
    lang = nextLang === 'ru' ? 'ru' : 'en';
    document.documentElement.lang = lang;
    document.querySelectorAll('.lang-btn').forEach((b) => {
      const active = b.dataset.lang === lang;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const val = t(el.dataset.i18n);
      if (typeof val === 'string') el.textContent = val;
    });
    if (attachedFile) $('fileLabel').textContent = t('attached')(attachedFile.name);
    updateStudentHint();
    if (lastResult) renderResult(lastResult, lastWasDemo, true);
    else renderSavedHistory();
  }

  function recurrenceClass(label) {
    const s = String(label || '').toLowerCase();
    if (s.includes('fossil')) return 'fossilized';
    if (s.includes('recurr')) return 'recurring';
    return 'new';
  }

  function renderResult(data, isDemo, preserveSavedFlag = false) {
    lastResult = data;
    lastWasDemo = isDemo;
    if (!preserveSavedFlag) savedForCurrentResult = false;

    const saveBtn = $('saveLogBtn');
    saveBtn.disabled = savedForCurrentResult;
    saveBtn.textContent = savedForCurrentResult ? t('btnSavedLog') : t('btnSaveLog');

    $('emptyState').classList.add('hidden');
    $('resultContent').classList.remove('hidden');

    const banner = $('modeBanner');
    banner.classList.toggle('hidden', !isDemo);
    if (isDemo) banner.textContent = t('previewBanner');

    const compact = $('modeSelect').value === 'compact';
    $('metaLine').textContent = `${currentStudentName()} · ${data.inferred_level || $('examSelect').value} · ${compact ? 'Compact' : 'Full'}`;

    $('rubricTable').innerHTML = !compact && data.rubric?.length
      ? `<table class="data-table"><thead><tr><th>${escapeHtml(t('thCriterion'))}</th><th>${escapeHtml(t('thBand'))}</th><th>${escapeHtml(t('thEvidence'))}</th></tr></thead><tbody>${
          data.rubric.map((r) => `<tr><td>${escapeHtml(r.criterion)}</td><td><strong>${escapeHtml(r.band)}</strong></td><td>${escapeHtml(r.note)}</td></tr>`).join('')
        }</tbody></table>`
      : '';

    $('triageList').innerHTML = (data.priority_errors || []).map((e) =>
      `<li><strong>${escapeHtml(e.pattern)}</strong><span class="tag ${recurrenceClass(e.recurrence)}">${escapeHtml(e.recurrence)}</span><span class="cause-note">${escapeHtml(e.cause)}</span><span class="quote-line">"${escapeHtml(e.quote)}"</span></li>`
    ).join('');

    $('spiralBlock').classList.toggle('hidden', compact);
    $('spiralList').innerHTML = (data.spiral || []).map((s) => `<li>${escapeHtml(s)}</li>`).join('');
    $('warmupItems').innerHTML = (data.warmup_items || []).map((w) => `<li>${escapeHtml(w)}</li>`).join('');
    $('warmupKey').textContent = data.warmup_answers || '';

    $('printMeta').textContent = `${currentStudentName()} · ${data.inferred_level || $('examSelect').value} · ${new Date().toISOString().slice(0, 10)}`;
    $('strengthsList').innerHTML = (data.strengths || []).map((s) => `<li>${escapeHtml(s)}</li>`).join('');
    $('hintsList').innerHTML = (data.hints || []).map((h) => `<li>"${escapeHtml(h.quote)}" &rarr; ${escapeHtml(h.clue)}</li>`).join('');

    $('newLogTable').innerHTML = renderLogTable(
      (data.priority_errors || []).map((e) => ({
        pattern: e.pattern,
        cause: e.cause,
        count: e.recurrence,
        next_review: e.next_review || 'Lesson 1 warm-up'
      }))
    );
    renderSavedHistory();
  }

  function renderLogTable(rows) {
    if (!rows || !rows.length) return `<p class="field-hint">${escapeHtml(t('noRows'))}</p>`;
    return `<table class="data-table"><thead><tr><th>${escapeHtml(t('thPattern'))}</th><th>${escapeHtml(t('thCause'))}</th><th>${escapeHtml(t('thCount'))}</th><th>${escapeHtml(t('thNext'))}</th></tr></thead><tbody>${
      rows.map((r) => `<tr><td>${escapeHtml(r.pattern)}</td><td>${escapeHtml(r.cause)}</td><td>${escapeHtml(r.count)}</td><td>${escapeHtml(r.next_review)}</td></tr>`).join('')
    }</tbody></table>`;
  }

  function renderSavedHistory() {
    const s = students[currentStudentName()];
    const rows = (s?.errors || []).map((e) => ({
      pattern: e.pattern,
      cause: e.cause,
      count: e.count >= 3 ? `Fossilized (${e.count}x)` : e.count === 2 ? 'Recurring (2x)' : 'New (1x)',
      next_review: e.next_review
    }));
    $('savedHistoryTable').innerHTML = renderLogTable(rows);
  }

  async function copyText(str) {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(str);
        $('statusText').textContent = t('statusCopied');
        return;
      }
    } catch (_) {}
    try {
      const ta = document.createElement('textarea');
      ta.value = str;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      $('statusText').textContent = t('statusCopied');
    } catch (_) {
      $('statusText').textContent = t('statusCopyFail');
    }
  }

  async function handleFile(file) {
    if (!file) return;
    if (file.size > 6 * 1024 * 1024) {
      $('statusText').textContent = t('statusTooBig');
      return;
    }
    try {
      if (file.type === 'text/plain' || file.name.endsWith('.txt')) {
        $('submissionText').value = await file.text();
        $('statusText').textContent = t('attached')(file.name);
        return;
      }
      if (file.type.startsWith('image/')) {
        const compressed = await resizeImageToJpeg(file, 1200);
        attachedFile = { name: file.name, mimeType: 'image/jpeg', base64: compressed };
      } else if (file.type === 'application/pdf') {
        const b64 = await readFileAsBase64(file);
        attachedFile = { name: file.name, mimeType: 'application/pdf', base64: b64 };
      } else {
        $('statusText').textContent = t('statusBadType');
        return;
      }
      $('fileLabel').textContent = t('attached')(file.name);
      $('clearFileBtn').classList.remove('hidden');
      $('statusText').textContent = '';
    } catch (_) {
      $('statusText').textContent = t('statusBadType');
    }
  }

  function readFileAsDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  async function readFileAsBase64(file) {
    return (await readFileAsDataUrl(file)).split(',')[1];
  }

  async function resizeImageToJpeg(file, maxWidth) {
    // Use data: URL (not blob:) so strict CSP img-src 'self' data: in _headers allows it
    const dataUrl = await readFileAsDataUrl(file);
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.82).split(',')[1]);
      };
      img.onerror = reject;
      img.src = dataUrl;
    });
  }

  async function onSubmit(ev) {
    ev.preventDefault();
    const text = $('submissionText').value.trim();
    if (!text && !attachedFile) {
      $('statusText').textContent = t('statusNeedInput');
      return;
    }

    const code = $('accessCode').value.trim();
    if (code) localStorage.setItem(CODE_KEY, code);

    $('checkBtn').disabled = true;
    $('statusText').textContent = t('statusChecking');

    const payload = {
      student: currentStudentName(),
      exam: $('examSelect').value,
      mode: $('modeSelect').value,
      text,
      file: attachedFile,
      priorErrors: students[currentStudentName()]?.errors || []
    };

    try {
      const res = await fetch('/api/check-homework', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(code ? { 'x-access-code': code } : {})
        },
        body: JSON.stringify(payload)
      });
      if (!res.ok) {
        if (res.status === 404 && (location.hostname === 'localhost' || location.hostname === '127.0.0.1' || location.protocol === 'file:')) {
          renderResult(SAMPLE_RESULT, true);
          $('statusText').textContent = t('statusSample');
          return;
        }
        const err = await res.json().catch(() => ({ error: `HTTP ${res.status}` }));
        throw new Error(err.error || `HTTP ${res.status}`);
      }
      renderResult(await res.json(), false);
      $('statusText').textContent = t('statusDone');
    } catch (err) {
      if (text === SAMPLE_TEXT) {
        renderResult(SAMPLE_RESULT, true);
        $('statusText').textContent = t('statusSample');
      } else {
        $('statusText').textContent = `API unavailable (${err.message})`;
      }
    } finally {
      $('checkBtn').disabled = false;
    }
  }

  // Event wiring
  document.querySelectorAll('.lang-btn').forEach((btn) =>
    btn.addEventListener('click', () => setLang(btn.dataset.lang))
  );

  document.querySelectorAll('.tab').forEach((tab) =>
    tab.addEventListener('click', () => {
      document.querySelectorAll('.tab').forEach((x) => {
        x.classList.toggle('active', x === tab);
        x.setAttribute('aria-selected', x === tab ? 'true' : 'false');
      });
      document.querySelectorAll('.tab-pane').forEach((p) =>
        p.classList.toggle('active', p.id === `pane-${tab.dataset.tab}`)
      );
    })
  );

  $('studentSelect').addEventListener('change', () => {
    updateStudentHint();
    renderSavedHistory();
  });

  $('addStudentBtn').addEventListener('click', () => {
    $('newStudentRow').classList.remove('hidden');
    $('newStudentInput').value = '';
    $('newStudentInput').focus();
  });

  $('cancelStudentBtn').addEventListener('click', () => {
    $('newStudentRow').classList.add('hidden');
  });

  $('confirmStudentBtn').addEventListener('click', () => {
    const clean = $('newStudentInput').value.trim();
    if (!clean) return;
    if (!students[clean]) students[clean] = { errors: [] };
    saveStudents();
    renderStudentSelect(clean);
    $('newStudentRow').classList.add('hidden');
  });

  $('newStudentInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.preventDefault(); $('confirmStudentBtn').click(); }
    if (e.key === 'Escape') $('cancelStudentBtn').click();
  });

  $('loadSampleBtn').addEventListener('click', () => {
    $('submissionText').value = SAMPLE_TEXT;
    $('examSelect').value = 'B1 General English';
    renderResult(SAMPLE_RESULT, true);
    $('statusText').textContent = t('statusSample');
  });

  const dz = $('dropzone');
  dz.addEventListener('click', () => $('fileInput').click());
  dz.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); $('fileInput').click(); } });
  dz.addEventListener('dragover', (e) => { e.preventDefault(); dz.classList.add('dragover'); });
  dz.addEventListener('dragleave', () => dz.classList.remove('dragover'));
  dz.addEventListener('drop', (e) => {
    e.preventDefault();
    dz.classList.remove('dragover');
    handleFile(e.dataTransfer.files[0]);
  });
  $('fileInput').addEventListener('change', (e) => handleFile(e.target.files[0]));
  $('clearFileBtn').addEventListener('click', (e) => {
    e.stopPropagation();
    attachedFile = null;
    $('fileInput').value = '';
    $('fileLabel').textContent = t('dropHint');
    $('clearFileBtn').classList.add('hidden');
  });

  $('checkerForm').addEventListener('submit', onSubmit);

  $('copyStudentBtn').addEventListener('click', () => {
    if (!lastResult) return;
    const lines = [
      `${t('hStrengths')}:`,
      ...(lastResult.strengths || []).map((s) => `- ${s}`),
      '',
      `${t('hHints')}:`,
      ...(lastResult.hints || []).map((h, i) => `${i + 1}. "${h.quote}" -> ${h.clue}`)
    ];
    copyText(lines.join('\n'));
  });

  $('printPdfBtn').addEventListener('click', () => window.print());

  $('saveLogBtn').addEventListener('click', () => {
    if (savedForCurrentResult || !lastResult?.priority_errors?.length) return;
    const name = currentStudentName();
    const list = students[name].errors;
    for (const err of lastResult.priority_errors) {
      const existing = list.find((x) => x.pattern.toLowerCase() === err.pattern.toLowerCase());
      if (existing) {
        existing.count += 1;
        existing.next_review = err.next_review || existing.next_review;
      } else {
        list.push({ pattern: err.pattern, cause: err.cause, count: 1, next_review: err.next_review || 'Lesson 1 warm-up' });
      }
    }
    savedForCurrentResult = true;
    $('saveLogBtn').disabled = true;
    $('saveLogBtn').textContent = t('btnSavedLog');
    saveStudents();
    updateStudentHint();
    renderSavedHistory();
    $('statusText').textContent = t('statusSaved')(name);
  });

  $('copyLogBtn').addEventListener('click', () => {
    if (!lastResult?.priority_errors?.length) return;
    const md = [
      '| Pattern | Cause | Count | Next review |',
      '| :--- | :--- | :--- | :--- |',
      ...lastResult.priority_errors.map((e) => `| ${e.pattern} | ${e.cause} | ${e.recurrence} | ${e.next_review || 'Lesson 1 warm-up'} |`)
    ].join('\n');
    copyText(md);
  });

  $('exportBtn').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(students, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `esl-error-logs-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });

  // Init
  $('accessCode').value = localStorage.getItem(CODE_KEY) || '';
  renderStudentSelect();
})();
