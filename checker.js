(() => {
  const STORAGE_KEY = 'esl_checker_students_v1';
  const CODE_KEY = 'esl_checker_invite_code';

  const I18N = {
    en: {
      navHome: 'Main site',
      kicker: 'Teacher preview · Russian-L1 ESL',
      title: 'Homework checker',
      subtitle: "Drop a student's text, photo, or PDF. Get top 2–3 priority errors, self-correction hints without rewrites, a 3-lesson spiral, and a printable student sheet.",
      labelStudent: 'Student',
      btnAddStudent: '+ New',
      labelExam: 'Level / exam',
      labelMode: 'Output depth',
      modeFull: 'Full (rubric + 3-lesson spiral + warm-up)',
      modeCompact: 'Compact (short A1-A2 homework)',
      labelCode: 'Invite code (live API only)',
      labelText: 'Student work',
      btnSample: 'Load sample B1 homework',
      labelFile: 'Or attach photo / PDF',
      dropHint: 'Drop a photo, PDF, or .txt file here, or click to choose',
      btnClear: 'Remove',
      btnCheck: 'Check homework',
      emptyTitle: 'Ready when you are',
      emptyDesc: 'Paste a homework paragraph or click "Load sample B1 homework" to preview the teacher summary, student feedback sheet, and recurring error log.',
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
      btnCopyMd: 'Copy Markdown',
      btnExport: 'Export backup',
      hNewErrors: 'From this submission',
      hSavedHistory: 'Saved history in this browser'
    },
    ru: {
      navHome: 'Главная',
      kicker: 'Превью для преподавателя · ESL (L1 русский)',
      title: 'Проверка домашек',
      subtitle: 'Вставьте текст, фото или PDF ученика. Получите 2–3 главные ошибки, подсказки для самопроверки без переписывания, план на 3 урока и чистый лист для ученика в A4 PDF.',
      labelStudent: 'Ученик',
      btnAddStudent: '+ Добавить',
      labelExam: 'Уровень / экзамен',
      labelMode: 'Формат',
      modeFull: 'Полный (рубрика + 3 урока + разминка)',
      modeCompact: 'Компактный (короткая домашка A1–A2)',
      labelCode: 'Код доступа (для живого API)',
      labelText: 'Работа ученика',
      btnSample: 'Загрузить пример (B1)',
      labelFile: 'Или прикрепите фото / PDF',
      dropHint: 'Перетащите фото, PDF или .txt сюда, или нажмите для выбора',
      btnClear: 'Убрать',
      btnCheck: 'Проверить работу',
      emptyTitle: 'Готово к проверке',
      emptyDesc: 'Вставьте текст ученика или нажмите «Загрузить пример (B1)», чтобы посмотреть сводку для учителя, фидбек для ученика и журнал повторяющихся ошибок.',
      tabTeacher: 'Для учителя',
      tabStudent: 'Для ученика',
      tabLog: 'Журнал ошибок',
      hScorecard: 'Оценка и главные ошибки',
      hSpiral: 'Спираль на 3 урока и разминка',
      hWarmup: 'Разминка на 5 минут',
      labelAnswers: 'Ответы:',
      btnCopy: 'Скопировать для Telegram',
      btnPdf: 'Сохранить A4 PDF',
      hStrengths: 'Что получилось хорошо',
      hHints: 'Что поправить самостоятельно',
      btnSaveLog: 'Сохранить в журнал ученика',
      btnCopyMd: 'Копировать Markdown',
      btnExport: 'Экспорт бэкапа',
      hNewErrors: 'Из этой работы',
      hSavedHistory: 'История в этом браузере'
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

  let students = loadStudents();
  let attachedFile = null; // { name, mimeType, base64 }
  let lastResult = null;

  const $ = (id) => document.getElementById(id);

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

  function renderStudentSelect(selectName) {
    const sel = $('studentSelect');
    const names = Object.keys(students);
    sel.innerHTML = names.map((n) => `<option value="${escapeHtml(n)}">${escapeHtml(n)}</option>`).join('');
    if (selectName && students[selectName]) sel.value = selectName;
    updateStudentHint();
    renderSavedHistory();
  }

  function updateStudentHint() {
    const s = students[currentStudentName()];
    const count = s ? s.errors.length : 0;
    $('studentHistoryHint').textContent = count
      ? `${count} tracked error pattern(s) in this browser.`
      : 'No saved errors yet for this student.';
  }

  function escapeHtml(str) {
    return String(str || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function setLang(lang) {
    document.documentElement.lang = lang;
    document.querySelectorAll('.lang-btn').forEach((b) => b.classList.toggle('active', b.dataset.lang === lang));
    const dict = I18N[lang] || I18N.en;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.dataset.i18n;
      if (dict[k]) el.textContent = dict[k];
    });
  }

  function recurrenceClass(label) {
    const s = String(label || '').toLowerCase();
    if (s.includes('fossil')) return 'fossilized';
    if (s.includes('recurr')) return 'recurring';
    return 'new';
  }

  function renderResult(data, isDemo) {
    lastResult = data;
    $('emptyState').classList.add('hidden');
    $('resultContent').classList.remove('hidden');

    const banner = $('modeBanner');
    if (isDemo) {
      banner.classList.remove('hidden');
      banner.textContent = 'Preview mode (no live API connected here): showing realistic sample output. Deploy on Netlify with GEMINI_API_KEY to grade any submission live.';
    } else {
      banner.classList.add('hidden');
    }

    const compact = $('modeSelect').value === 'compact';
    $('metaStrip').innerHTML =
      `<span class="pill">${escapeHtml(currentStudentName())}</span>` +
      `<span class="pill">${escapeHtml(data.inferred_level || $('examSelect').value)}</span>` +
      `<span class="pill">${compact ? 'Compact' : 'Full'}</span>`;

    $('rubricTable').innerHTML = !compact && data.rubric?.length
      ? `<table class="data-table"><thead><tr><th>Criterion</th><th>Band</th><th>Evidence</th></tr></thead><tbody>${
          data.rubric.map((r) => `<tr><td>${escapeHtml(r.criterion)}</td><td><strong>${escapeHtml(r.band)}</strong></td><td>${escapeHtml(r.note)}</td></tr>`).join('')
        }</tbody></table>`
      : '';

    $('triageList').innerHTML = (data.priority_errors || []).map((e) =>
      `<li><strong>${escapeHtml(e.pattern)}</strong> <span class="pill ${recurrenceClass(e.recurrence)}">${escapeHtml(e.recurrence)}</span> <span class="pill">${escapeHtml(e.cause)}</span><br><small>"${escapeHtml(e.quote)}"</small></li>`
    ).join('');

    $('spiralBlock').classList.toggle('hidden', compact);
    $('spiralList').innerHTML = (data.spiral || []).map((s) => `<li>${escapeHtml(s)}</li>`).join('');
    $('warmupItems').innerHTML = (data.warmup_items || []).map((w) => `<li>${escapeHtml(w)}</li>`).join('');
    $('warmupKey').textContent = data.warmup_answers || '';

    // Student tab + print header
    $('printMeta').textContent = `${currentStudentName()} · ${data.inferred_level || $('examSelect').value} · ${new Date().toISOString().slice(0, 10)}`;
    $('strengthsList').innerHTML = (data.strengths || []).map((s) => `<li>${escapeHtml(s)}</li>`).join('');
    $('hintsList').innerHTML = (data.hints || []).map((h) => `<li>"${escapeHtml(h.quote)}" &rarr; ${escapeHtml(h.clue)}</li>`).join('');

    // Error log tab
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
    if (!rows || !rows.length) return '<p class="field-hint">No rows yet.</p>';
    return `<table class="data-table"><thead><tr><th>Pattern</th><th>Cause</th><th>Count</th><th>Next review</th></tr></thead><tbody>${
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

  async function handleFile(file) {
    if (!file) return;
    if (file.size > 6 * 1024 * 1024) {
      $('statusText').textContent = 'File too large (max 6 MB).';
      return;
    }
    if (file.type === 'text/plain' || file.name.endsWith('.txt')) {
      $('submissionText').value = await file.text();
      $('statusText').textContent = `Loaded text from ${file.name}.`;
      return;
    }
    if (file.type.startsWith('image/')) {
      const compressed = await resizeImageToJpeg(file, 1200);
      attachedFile = { name: file.name, mimeType: 'image/jpeg', base64: compressed };
    } else if (file.type === 'application/pdf') {
      const b64 = await readFileAsBase64(file);
      attachedFile = { name: file.name, mimeType: 'application/pdf', base64: b64 };
    } else {
      $('statusText').textContent = 'Unsupported file type. Use JPG, PNG, PDF, or TXT.';
      return;
    }
    $('fileLabel').textContent = `Attached: ${file.name}`;
    $('clearFileBtn').classList.remove('hidden');
    $('statusText').textContent = '';
  }

  function readFileAsBase64(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result).split(',')[1]);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  function resizeImageToJpeg(file, maxWidth) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      const url = URL.createObjectURL(file);
      img.onload = () => {
        URL.revokeObjectURL(url);
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.82).split(',')[1]);
      };
      img.onerror = reject;
      img.src = url;
    });
  }

  async function onSubmit(ev) {
    ev.preventDefault();
    const text = $('submissionText').value.trim();
    if (!text && !attachedFile) {
      $('statusText').textContent = 'Paste student text or attach a file first.';
      return;
    }

    const code = $('accessCode').value.trim();
    if (code) localStorage.setItem(CODE_KEY, code);

    $('checkBtn').disabled = true;
    $('statusText').textContent = 'Checking homework...';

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
          $('statusText').textContent = 'Loaded local preview.';
          return;
        }
        const err = await res.json().catch(() => ({ error: `HTTP ${res.status}` }));
        throw new Error(err.error || `HTTP ${res.status}`);
      }
      const data = await res.json();
      renderResult(data, false);
      $('statusText').textContent = 'Done.';
    } catch (err) {
      if (text === SAMPLE_TEXT) {
        renderResult(SAMPLE_RESULT, true);
        $('statusText').textContent = 'Loaded preview output.';
      } else {
        $('statusText').textContent = `Could not reach live API (${err.message}). Click "Load sample B1 homework" to test the UI.`;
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
      document.querySelectorAll('.tab').forEach((t) => {
        t.classList.toggle('active', t === tab);
        t.setAttribute('aria-selected', t === tab ? 'true' : 'false');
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
    const name = prompt('Student name or alias (saved only in your browser):');
    if (!name || !name.trim()) return;
    const clean = name.trim();
    if (!students[clean]) students[clean] = { errors: [] };
    saveStudents();
    renderStudentSelect(clean);
  });

  $('loadSampleBtn').addEventListener('click', () => {
    $('submissionText').value = SAMPLE_TEXT;
    $('examSelect').value = 'B1 General English';
    renderResult(SAMPLE_RESULT, true);
    $('statusText').textContent = 'Sample preview loaded.';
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
    $('fileLabel').textContent = I18N[document.documentElement.lang || 'en'].dropHint;
    $('clearFileBtn').classList.add('hidden');
  });

  $('checkerForm').addEventListener('submit', onSubmit);

  $('copyStudentBtn').addEventListener('click', async () => {
    if (!lastResult) return;
    const lines = [
      'What worked well:',
      ...(lastResult.strengths || []).map((s) => `- ${s}`),
      '',
      'Things to fix yourself:',
      ...(lastResult.hints || []).map((h, i) => `${i + 1}. "${h.quote}" -> ${h.clue}`)
    ];
    await navigator.clipboard.writeText(lines.join('\n'));
    $('statusText').textContent = 'Student feedback copied.';
  });

  $('printPdfBtn').addEventListener('click', () => window.print());

  $('saveLogBtn').addEventListener('click', () => {
    if (!lastResult?.priority_errors?.length) return;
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
    saveStudents();
    updateStudentHint();
    renderSavedHistory();
    $('statusText').textContent = `Saved to ${name}'s browser log.`;
  });

  $('copyLogBtn').addEventListener('click', async () => {
    if (!lastResult?.priority_errors?.length) return;
    const md = [
      '| Pattern | Cause | Count | Next review |',
      '| :--- | :--- | :--- | :--- |',
      ...lastResult.priority_errors.map((e) => `| ${e.pattern} | ${e.cause} | ${e.recurrence} | ${e.next_review || 'Lesson 1 warm-up'} |`)
    ].join('\n');
    await navigator.clipboard.writeText(md);
    $('statusText').textContent = 'Markdown table copied.';
  });

  $('exportBtn').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(students, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `esl-error-logs-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  });

  // Init
  $('accessCode').value = localStorage.getItem(CODE_KEY) || '';
  renderStudentSelect();
})();
