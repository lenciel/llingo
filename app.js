// llingo — Multi-Course Interactive Lesson Engine (French CE Level 1 + English EAL Narrative Tenses & Proofreading)
(() => {
  const COURSES = {
    fr: {
      id: 'fr',
      name: 'French',
      lang: 'fr-FR',
      subtitle: 'Year 8 · 8FCW · 13+ CE Level 1 French',
      bannerTitle: "Matt's Daily French Quest (15 Mins)",
      voiceLabel: '🗣️ French Voice (fr-FR, Offline):',
      testPhrase: 'Bonjour Matt ! On va réussir le français !',
      testBtnLabel: '🔊 Test "Bonjour Matt!"',
      blitzBtnLabel: '⚡ 2-Min Verb Blitz',
      speakBtnLabel: '🎙️ Speaking Coach',
      practiceSpeakTitle: 'Speaking Coach (CE Oral)',
      practiceSpeakDesc: 'Listen to native French and repeat aloud! Checks pronunciation word-by-word with green/orange highlights.',
      practiceBlitzTitle: 'Big 4 Verbs Blitz',
      practiceBlitzDesc: 'Rapid-fire mix of <b>être, avoir, aller, faire</b> + Past &amp; Future tenses — the #1 score booster for 13+ CE.',
      practiceMixTitle: 'Random CE Mixed Review',
      practiceMixDesc: 'A 10-question mini mock pulling from all French units (listening, matching, typing &amp; sentence building).',
      grammarHeading: '📖 Year 8 / CE Level 1 French Cheat-Sheet',
      grammarSub: 'Click any French phrase below to hear it spoken aloud offline!',
      tipPrefix: 'CE Tip:',
      typePlaceholder: 'Type your French answer here...',
      helperChars: ['é', 'è', 'ê', 'à', 'ç', 'ô', 'ù', 'î', 'œ', "'"],
      blitzUnits: ['u2', 'u6', 'u7'],
      data: window.FRENCH_CURRICULUM
    },
    en: {
      id: 'en',
      name: 'English',
      lang: 'en-GB',
      subtitle: 'Year 8 · EAL · Narrative Tenses & Proofreading',
      bannerTitle: "Matt's Daily English Quest (Tenses & Proofreading)",
      voiceLabel: '🗣️ British English Voice (en-GB, Offline):',
      testPhrase: 'Well done Matt! Remember to check your narrative tenses and punctuation.',
      testBtnLabel: '🔊 Test UK Voice',
      blitzBtnLabel: '⚡ Irregular Verbs Blitz',
      speakBtnLabel: '🎙️ Read-Aloud Fluency',
      practiceSpeakTitle: 'Read-Aloud Fluency & Pauses',
      practiceSpeakDesc: 'Read well-punctuated British English narrative sentences aloud — the fastest way to hear grammar & punctuation!',
      practiceBlitzTitle: 'Irregular Verbs & Tenses Blitz',
      practiceBlitzDesc: 'Rapid-fire drill on <b>caught, taught, began/begun, wrote/written</b> + Past Continuous &amp; Past Perfect.',
      practiceMixTitle: 'Proofreading Detective Mock',
      practiceMixDesc: 'A 10-question mixed drill on tense consistency, comma splices, apostrophes &amp; dialogue punctuation.',
      grammarHeading: '📖 Year 8 English Narrative Tenses & Proofreading Guide',
      grammarSub: 'Click any irregular verb below to hear British English pronunciation offline!',
      tipPrefix: 'EAL Tip:',
      typePlaceholder: 'Type your English answer here (watch spelling & punctuation!)...',
      helperChars: ["'", '"', ',', ';', '.', '!', '?'],
      blitzUnits: ['en_u1', 'en_u2', 'en_u4', 'en_u5'],
      data: window.ENGLISH_CURRICULUM
    }
  };

  const Audio = window.FrenchAudio;
  const STORAGE_KEY = 'dragon_french_quest_matt_v1';

  const todayStr = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  };

  function defaultState() {
    return {
      activeCourse: 'fr',
      xp: 0,
      todayXP: 0,
      lastDate: '',
      streak: 0,
      completedLessons: {},
      mistakesByCourse: { fr: [], en: [] },
      totalAnswered: 0,
      totalCorrect: 0,
      relaxedHearts: true
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const s = Object.assign(defaultState(), parsed);
      // Migrate legacy v1 mistakes array cleanly into fr course
      if (!s.mistakesByCourse) {
        s.mistakesByCourse = { fr: Array.isArray(parsed.mistakes) ? parsed.mistakes : [], en: [] };
      }
      if (!Array.isArray(s.mistakesByCourse.fr)) s.mistakesByCourse.fr = [];
      if (!Array.isArray(s.mistakesByCourse.en)) s.mistakesByCourse.en = [];
      if (!COURSES[s.activeCourse]) s.activeCourse = 'fr';

      const today = todayStr();
      if (s.lastDate && s.lastDate !== today) {
        s.todayXP = 0;
        const prev = new Date(s.lastDate + 'T00:00:00');
        const cur = new Date(today + 'T00:00:00');
        const diffDays = Math.round((cur - prev) / 86400000);
        if (diffDays > 1) s.streak = 0;
      }
      return s;
    } catch (_) {
      return defaultState();
    }
  }

  let state = loadState();
  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
  }

  function course() {
    return COURSES[state.activeCourse] || COURSES.fr;
  }

  function currentMistakes() {
    return state.mistakesByCourse[state.activeCourse];
  }

  const $ = id => document.getElementById(id);
  const unitsContainer = $('units-container');
  const grammarContainer = $('grammar-container');
  const lessonScreen = $('lesson-screen');
  const vocabModal = $('vocab-modal');
  const completeModal = $('complete-modal');

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function normalize(str) {
    return (str || '')
      .trim()
      .toLowerCase()
      .replace(/[’‘`]/g, "'")
      .replace(/\s+/g, ' ')
      .replace(/[.!?]+$/g, '');
  }

  function stripAccents(str) {
    return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  function populateVoices() {
    const c = course();
    Audio.setLanguage(c.lang);
    const sel = $('voice-select');
    const voices = Audio.getVoicesForLang(c.lang);
    sel.innerHTML = '';
    if (voices.length === 0) {
      const opt = document.createElement('option');
      opt.textContent = `Default Browser (${c.lang})`;
      sel.appendChild(opt);
      return;
    }
    voices.forEach((v, idx) => {
      const opt = document.createElement('option');
      opt.value = v.voiceURI;
      opt.textContent = `${v.name} (${v.lang})${v.localService ? ' ★ Local' : ''}`;
      if (idx === 0) opt.selected = true;
      sel.appendChild(opt);
    });
    Audio.setVoiceURI(voices[0].voiceURI, c.lang);
  }

  if ('speechSynthesis' in window) {
    window.speechSynthesis.onvoiceschanged = populateVoices;
  }

  $('voice-select').addEventListener('change', e => Audio.setVoiceURI(e.target.value, course().lang));
  $('btn-test-voice').addEventListener('click', () => Audio.speak(course().testPhrase, false, course().lang));
  $('chk-relaxed').checked = state.relaxedHearts;
  $('chk-relaxed').addEventListener('change', e => {
    state.relaxedHearts = e.target.checked;
    saveState();
  });

  $('btn-sfx').addEventListener('click', () => {
    const m = Audio.toggleMute();
    $('btn-sfx').textContent = m ? '🔇' : '🔊';
  });

  // Course Switcher (French <-> English)
  document.querySelectorAll('.course-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.course;
      if (!COURSES[next] || next === state.activeCourse) return;
      state.activeCourse = next;
      saveState();
      applyCourseTheme();
      renderGrammar();
      renderAll();
    });
  });

  function applyCourseTheme() {
    const c = course();
    Audio.setLanguage(c.lang);
    document.querySelectorAll('.course-btn').forEach(b => b.classList.toggle('active', b.dataset.course === c.id));
    $('brand-sub').textContent = c.subtitle;
    $('daily-title').textContent = c.bannerTitle;
    $('daily-banner').classList.toggle('en-theme', c.id === 'en');
    $('voice-label').textContent = c.voiceLabel;
    $('btn-test-voice').textContent = c.testBtnLabel;
    $('btn-blitz').textContent = c.blitzBtnLabel;
    $('btn-speak-coach-home').textContent = c.speakBtnLabel;
    $('pc-speak-title').textContent = c.practiceSpeakTitle;
    $('pc-speak-desc').innerHTML = c.practiceSpeakDesc;
    $('pc-blitz-title').textContent = c.practiceBlitzTitle;
    $('pc-blitz-desc').innerHTML = c.practiceBlitzDesc;
    $('pc-mix-title').textContent = c.practiceMixTitle;
    $('pc-mix-desc').innerHTML = c.practiceMixDesc;
    $('grammar-heading').textContent = c.grammarHeading;
    $('grammar-sub').textContent = c.grammarSub;
    populateVoices();
  }

  // Navigation Tabs
  document.querySelectorAll('.nav-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const target = tab.dataset.view;
      document.querySelectorAll('.view').forEach(v => v.classList.add('hidden'));
      $('view-' + target).classList.remove('hidden');
      renderAll();
    });
  });

  function renderHeader() {
    const c = course();
    $('stat-streak').textContent = state.streak;
    $('stat-xp').textContent = state.xp;
    $('stat-today').textContent = state.todayXP;
    const pct = Math.min(100, Math.round((state.todayXP / 60) * 100));
    $('daily-bar-fill').style.width = pct + '%';
    $('daily-message').textContent = state.todayXP >= 60
      ? '🎉 Daily 15-minute goal smashed! Bonus XP unlocked for extra rounds.'
      : `Earn ${60 - state.todayXP} more XP today (about 2 short ${c.name} lessons) to hit your daily goal!`;

    const mCount = currentMistakes().length;
    const badge = $('mistakes-badge');
    badge.textContent = mCount;
    badge.classList.toggle('hidden', mCount === 0);

    $('mistakes-desc').textContent = mCount > 0
      ? `You have ${mCount} saved tricky ${c.name} question${mCount > 1 ? 's' : ''}. Clear them out to lock them in!`
      : `Zero saved ${c.name} mistakes right now — keep playing and any misses will collect here automatically.`;
    $('btn-practice-mistakes').disabled = mCount === 0;

    $('ps-lessons').textContent = Object.keys(state.completedLessons).length;
    $('ps-total').textContent = state.totalAnswered;
    const acc = state.totalAnswered > 0 ? Math.round((state.totalCorrect / state.totalAnswered) * 100) : 0;
    $('ps-acc').textContent = acc + '%';
    $('ps-weak').textContent = state.mistakesByCourse.fr.length + state.mistakesByCourse.en.length;
  }

  function renderUnits() {
    const c = course();
    const UNITS = c.data.UNITS;
    unitsContainer.innerHTML = '';
    for (const unit of UNITS) {
      const card = document.createElement('div');
      card.className = 'unit-card';
      card.innerHTML = `
        <div class="unit-header" style="background: linear-gradient(135deg, ${unit.color}, ${unit.darkColor});">
          <div class="uh-left">
            <div class="uh-icon">${unit.icon}</div>
            <div>
              <div class="uh-kicker">${c.name} · Unit ${unit.num}</div>
              <div class="uh-title">${unit.title}</div>
              <div class="uh-sub">${unit.subtitle}</div>
            </div>
          </div>
          <button class="btn-vocab" data-unit="${unit.id}">🔊 Key List (${unit.vocab.length})</button>
        </div>
        <div class="unit-body">
          <div class="unit-tip">💡 <b>${c.tipPrefix}</b> ${unit.tip}</div>
          <div class="lessons-row"></div>
        </div>
      `;
      const row = card.querySelector('.lessons-row');
      for (const lesson of unit.lessons) {
        const doneCount = state.completedLessons[lesson.id] || 0;
        const btn = document.createElement('button');
        btn.className = 'lesson-node' + (doneCount > 0 ? ' done' : '');
        btn.innerHTML = `
          <div>
            <div class="ln-title">${lesson.title}</div>
            <div class="ln-meta">${lesson.questions.length} challenges · +${lesson.xp} XP${doneCount > 0 ? ` · Done ${doneCount}×` : ''}</div>
          </div>
          <div class="ln-badge">${doneCount > 0 ? '⭐' : '▶'}</div>
        `;
        btn.addEventListener('click', () => startLesson(lesson.id, `${unit.title} — ${lesson.title}`, lesson.questions, lesson.xp));
        row.appendChild(btn);
      }
      card.querySelector('.btn-vocab').addEventListener('click', () => openVocabModal(unit));
      unitsContainer.appendChild(card);
    }
  }

  function openVocabModal(unit) {
    const c = course();
    $('vocab-modal-title').textContent = `${unit.icon} Unit ${unit.num}: ${unit.title}`;
    $('vocab-modal-tip').textContent = `💡 ${unit.tip} (Tap any card to hear ${c.name} pronunciation!)`;
    const list = $('vocab-list');
    list.innerHTML = '';
    for (const item of unit.vocab) {
      const div = document.createElement('div');
      div.className = 'vocab-row';
      div.innerHTML = `<div><div class="vr-fr">${item.fr}</div><div class="vr-en">${item.en}</div></div><span>🔊</span>`;
      div.addEventListener('click', () => Audio.speak(item.fr.replace(/→/g, ', '), false, c.lang));
      list.appendChild(div);
    }
    vocabModal.classList.remove('hidden');
  }
  $('btn-close-vocab').addEventListener('click', () => vocabModal.classList.add('hidden'));
  vocabModal.addEventListener('click', e => { if (e.target === vocabModal) vocabModal.classList.add('hidden'); });

  function renderGrammar() {
    const c = course();
    grammarContainer.innerHTML = '';
    for (const sec of c.data.GRAMMAR_GUIDE) {
      const card = document.createElement('div');
      card.className = 'grammar-card';
      let html = `<h3>${sec.title}</h3>`;
      if (sec.headers) {
        html += `<table class="verb-table"><thead><tr>${sec.headers.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>`;
        for (const row of sec.rows) {
          html += `<tr><td><b>${row[0]}</b></td>${row.slice(1).map(cell => `<td><span class="speak-inline" data-say="${cell.replace(/"/g, '&quot;')}">🔊 ${cell}</span></td>`).join('')}</tr>`;
        }
        html += `</tbody></table>`;
      }
      if (sec.bullets) {
        html += `<ul class="grammar-bullets">${sec.bullets.map(b => `<li>${b}</li>`).join('')}</ul>`;
      }
      card.innerHTML = html;
      card.querySelectorAll('.speak-inline').forEach(el => {
        el.addEventListener('click', () => Audio.speak(el.dataset.say, false, c.lang));
      });
      grammarContainer.appendChild(card);
    }
  }

  function renderAll() {
    renderHeader();
    renderUnits();
  }

  // ================= LESSON ENGINE =================
  let session = null;

  function qSignature(q) {
    return `${q.type}|${q.fr || ''}|${q.en || ''}|${Array.isArray(q.answer) ? q.answer.join(' ') : (q.answer || '')}`;
  }

  function addMistake(q) {
    if (q.type === 'match') return;
    const list = currentMistakes();
    const sig = qSignature(q);
    if (!list.some(m => qSignature(m) === sig)) {
      list.push(JSON.parse(JSON.stringify(q)));
      if (list.length > 40) list.shift();
    }
  }

  function removeMistake(q) {
    const sig = qSignature(q);
    state.mistakesByCourse[state.activeCourse] = currentMistakes().filter(m => qSignature(m) !== sig);
  }

  function startLesson(lessonId, title, questions, baseXP, isMistakeMode = false) {
    session = {
      lessonId,
      courseId: state.activeCourse,
      lang: course().lang,
      title,
      baseXP,
      isMistakeMode,
      queue: questions.map(q => JSON.parse(JSON.stringify(q))),
      totalInitial: questions.length,
      doneCount: 0,
      firstTryCorrect: 0,
      firstTrySeen: new Set(),
      combo: 0,
      bestCombo: 0,
      hearts: 5,
      answered: false,
      currentAnswer: null,
      matchState: null
    };
    lessonScreen.classList.remove('hidden');
    renderCurrentQuestion();
  }

  function updateLessonTop() {
    const pct = Math.min(100, Math.round((session.doneCount / Math.max(1, session.totalInitial)) * 100));
    $('lesson-prog-fill').style.width = pct + '%';
    $('lesson-hearts').textContent = state.relaxedHearts ? '❤️ ∞' : `❤️ ${session.hearts}`;
    const comboEl = $('lesson-combo');
    if (session.combo >= 2) {
      comboEl.textContent = `🔥 ${session.combo}x`;
      comboEl.classList.remove('hidden');
    } else {
      comboEl.classList.add('hidden');
    }
  }

  function resetFooter() {
    const footer = $('lesson-footer');
    footer.className = 'lesson-footer';
    $('feedback-box').classList.add('hidden');
    $('btn-skip').classList.remove('hidden');
    $('btn-check').classList.remove('hidden');
    $('btn-check').disabled = true;
    $('btn-continue').classList.add('hidden');
  }

  function renderCurrentQuestion() {
    if (!session || session.queue.length === 0) {
      finishLesson();
      return;
    }
    session.answered = false;
    session.currentAnswer = null;
    session.matchState = null;
    updateLessonTop();
    resetFooter();

    const c = COURSES[session.courseId];
    const q = session.queue[0];
    const tagMap = {
      choice: 'MULTIPLE CHOICE',
      listen: 'LISTENING CHALLENGE',
      build: 'BUILD THE SENTENCE',
      type: c.id === 'fr' ? 'TYPE IN FRENCH' : 'TYPE THE EXACT FORM',
      match: 'MATCH THE PAIRS',
      speak: c.id === 'fr' ? 'SPEAK & CHECK (FRENCH) 🎙️' : 'READ ALOUD & CHECK (UK ENGLISH) 🎙️'
    };
    $('q-type-tag').textContent = tagMap[q.type] || 'CHALLENGE';
    $('q-prompt').textContent = q.prompt;

    const stim = $('q-stimulus');
    const stimText = $('q-stimulus-text');
    const btnNormal = $('btn-speak-normal');
    const btnSlow = $('btn-speak-slow');

    if (q.type === 'listen') {
      stim.classList.remove('hidden');
      btnNormal.classList.remove('hidden');
      btnSlow.classList.remove('hidden');
      stimText.textContent = 'Tap speaker to replay (🐢 for slow)';
      btnNormal.onclick = () => Audio.speak(q.fr, false, session.lang);
      btnSlow.onclick = () => Audio.speak(q.fr, true, session.lang);
      setTimeout(() => Audio.speak(q.fr, false, session.lang), 150);
    } else if (q.type === 'speak') {
      stim.classList.remove('hidden');
      btnNormal.classList.remove('hidden');
      btnSlow.classList.remove('hidden');
      stimText.textContent = 'Listen first, then tap the mic & read aloud clearly!';
      btnNormal.onclick = () => Audio.speak(q.fr, false, session.lang);
      btnSlow.onclick = () => Audio.speak(q.fr, true, session.lang);
      setTimeout(() => Audio.speak(q.fr, false, session.lang), 160);
    } else if (q.fr && q.type === 'choice') {
      stim.classList.remove('hidden');
      btnNormal.classList.remove('hidden');
      btnSlow.classList.remove('hidden');
      stimText.textContent = q.fr;
      btnNormal.onclick = () => Audio.speak(q.fr, false, session.lang);
      btnSlow.onclick = () => Audio.speak(q.fr, true, session.lang);
      setTimeout(() => Audio.speak(q.fr, false, session.lang), 120);
    } else if (q.en) {
      stim.classList.remove('hidden');
      btnNormal.classList.add('hidden');
      btnSlow.classList.add('hidden');
      stimText.textContent = q.en;
    } else {
      stim.classList.add('hidden');
    }

    const stage = $('q-stage');
    stage.innerHTML = '';

    if (q.type === 'choice' || q.type === 'listen') {
      const grid = document.createElement('div');
      grid.className = 'choices-grid';
      const opts = shuffle(q.options);
      opts.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.className = 'choice-btn';
        btn.dataset.val = opt;
        btn.innerHTML = `<span class="choice-num">${idx + 1}</span><span>${opt}</span>`;
        btn.addEventListener('click', () => {
          if (session.answered) return;
          Audio.tap();
          grid.querySelectorAll('.choice-btn').forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
          session.currentAnswer = opt;
          $('btn-check').disabled = false;
          if (c.id === 'fr' && q.en && !q.fr) Audio.speak(opt, false, 'fr-FR');
        });
        grid.appendChild(btn);
      });
      stage.appendChild(grid);
    } else if (q.type === 'build') {
      const tray = document.createElement('div');
      tray.className = 'answer-tray';
      const bank = document.createElement('div');
      bank.className = 'word-bank';
      const chosen = [];
      const bankWords = shuffle(q.bank.map((w, i) => ({ word: w, id: i })));

      function redrawBuild() {
        tray.innerHTML = '';
        chosen.forEach((item, pos) => {
          const t = document.createElement('button');
          t.className = 'word-tile';
          t.textContent = item.word;
          t.addEventListener('click', () => {
            if (session.answered) return;
            Audio.tap();
            chosen.splice(pos, 1);
            redrawBuild();
          });
          tray.appendChild(t);
        });
        bank.querySelectorAll('.word-tile').forEach(el => {
          const used = chosen.some(ch => ch.id === Number(el.dataset.id));
          el.classList.toggle('used', used);
        });
        session.currentAnswer = chosen.map(ch => ch.word);
        $('btn-check').disabled = chosen.length === 0;
      }

      bankWords.forEach(item => {
        const t = document.createElement('button');
        t.className = 'word-tile';
        t.dataset.id = item.id;
        t.textContent = item.word;
        t.addEventListener('click', () => {
          if (session.answered) return;
          Audio.tap();
          Audio.speak(item.word, false, session.lang);
          chosen.push(item);
          redrawBuild();
        });
        bank.appendChild(t);
      });

      stage.appendChild(tray);
      stage.appendChild(bank);
    } else if (q.type === 'type') {
      const inp = document.createElement('input');
      inp.type = 'text';
      inp.className = 'type-input';
      inp.placeholder = c.typePlaceholder;
      inp.autocomplete = 'off';
      inp.spellcheck = false;
      inp.addEventListener('input', () => {
        session.currentAnswer = inp.value;
        $('btn-check').disabled = inp.value.trim().length === 0;
      });
      stage.appendChild(inp);

      const bar = document.createElement('div');
      bar.className = 'accent-bar';
      c.helperChars.forEach(ch => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'accent-btn';
        b.textContent = ch;
        b.addEventListener('click', () => {
          const s = inp.selectionStart || inp.value.length;
          const e = inp.selectionEnd || inp.value.length;
          inp.value = inp.value.slice(0, s) + ch + inp.value.slice(e);
          inp.focus();
          inp.setSelectionRange(s + ch.length, s + ch.length);
          session.currentAnswer = inp.value;
          $('btn-check').disabled = inp.value.trim().length === 0;
        });
        bar.appendChild(b);
      });
      stage.appendChild(bar);

      if (q.hint) {
        const h = document.createElement('div');
        h.className = 'hint-line';
        h.textContent = `Hint: ${q.hint}`;
        stage.appendChild(h);
      }
      setTimeout(() => inp.focus(), 60);
    } else if (q.type === 'match') {
      $('btn-check').classList.add('hidden');
      const grid = document.createElement('div');
      grid.className = 'match-grid';
      const colL = document.createElement('div'); colL.className = 'match-col';
      const colR = document.createElement('div'); colR.className = 'match-col';
      const leftItems = shuffle(q.pairs.map((p, idx) => ({ text: p[0], idx })));
      const rightItems = shuffle(q.pairs.map((p, idx) => ({ text: p[1], idx })));

      const ms = { selL: null, selR: null, matched: 0, total: q.pairs.length, mistakes: 0 };
      session.matchState = ms;

      function tryPair() {
        if (!ms.selL || !ms.selR) return;
        const lEl = ms.selL, rEl = ms.selR;
        ms.selL = null; ms.selR = null;
        if (lEl.dataset.idx === rEl.dataset.idx) {
          Audio.correct();
          lEl.classList.remove('selected'); rEl.classList.remove('selected');
          lEl.classList.add('matched'); rEl.classList.add('matched');
          ms.matched++;
          if (ms.matched === ms.total) {
            resolveQuestion(true, 'All 5 pairs matched cleanly!');
          }
        } else {
          Audio.wrong();
          ms.mistakes++;
          lEl.classList.add('wrong'); rEl.classList.add('wrong');
          setTimeout(() => {
            lEl.classList.remove('selected', 'wrong');
            rEl.classList.remove('selected', 'wrong');
          }, 420);
        }
      }

      leftItems.forEach(item => {
        const b = document.createElement('button');
        b.className = 'match-tile';
        b.dataset.idx = item.idx;
        b.textContent = item.text;
        b.addEventListener('click', () => {
          if (b.classList.contains('matched') || session.answered) return;
          Audio.speak(item.text, false, session.lang);
          colL.querySelectorAll('.match-tile').forEach(x => x.classList.remove('selected'));
          b.classList.add('selected');
          ms.selL = b;
          tryPair();
        });
        colL.appendChild(b);
      });

      rightItems.forEach(item => {
        const b = document.createElement('button');
        b.className = 'match-tile';
        b.dataset.idx = item.idx;
        b.textContent = item.text;
        b.addEventListener('click', () => {
          if (b.classList.contains('matched') || session.answered) return;
          Audio.tap();
          colR.querySelectorAll('.match-tile').forEach(x => x.classList.remove('selected'));
          b.classList.add('selected');
          ms.selR = b;
          tryPair();
        });
        colR.appendChild(b);
      });

      grid.appendChild(colL);
      grid.appendChild(colR);
      stage.appendChild(grid);
    } else if (q.type === 'speak') {
      $('btn-check').classList.add('hidden');
      const box = document.createElement('div');
      box.className = 'speak-box';

      const wordsWrap = document.createElement('div');
      wordsWrap.className = 'speak-words-wrap';
      const tokens = q.fr.trim().split(/\s+/);
      function renderWordTokens(wordResults) {
        wordsWrap.innerHTML = '';
        (wordResults || tokens.map(t => ({ text: t, ok: null }))).forEach(w => {
          const span = document.createElement('span');
          span.className = 'sp-word' + (w.ok === true ? ' ok' : (w.ok === false ? ' miss' : ''));
          span.textContent = w.text;
          wordsWrap.appendChild(span);
        });
      }
      renderWordTokens(null);

      const meaning = document.createElement('div');
      meaning.className = 'speak-meaning';
      meaning.textContent = c.id === 'fr' ? `Meaning: "${q.en}"` : `Focus: ${q.en}`;

      const micBtn = document.createElement('button');
      micBtn.type = 'button';
      micBtn.className = 'mic-btn';
      micBtn.textContent = c.id === 'fr' ? '🎙️ Tap to Speak French' : '🎙️ Tap to Read Aloud';

      const heardEl = document.createElement('div');
      heardEl.className = 'speak-heard';
      const scoreEl = document.createElement('div');
      const errEl = document.createElement('div');
      errEl.className = 'speak-error hidden';

      const subActions = document.createElement('div');
      subActions.className = 'speak-sub-actions';

      const recBtn = document.createElement('button');
      recBtn.type = 'button';
      recBtn.className = 'btn-outline-sm';
      recBtn.textContent = '📼 Offline Record & Compare';

      const quietBtn = document.createElement('button');
      quietBtn.type = 'button';
      quietBtn.className = 'btn-outline-sm';
      quietBtn.textContent = '🤫 Can’t speak right now';
      quietBtn.addEventListener('click', () => {
        if (session.answered) return;
        Audio.stopListening();
        Audio.stopSelfRecord();
        session.queue.shift();
        session.doneCount++;
        renderCurrentQuestion();
      });

      const selfAudioWrap = document.createElement('div');
      selfAudioWrap.className = 'self-audio-wrap hidden';

      subActions.appendChild(recBtn);
      subActions.appendChild(quietBtn);

      let isListening = false;
      micBtn.addEventListener('click', () => {
        if (session.answered) return;
        if (isListening) {
          Audio.stopListening();
          return;
        }
        errEl.classList.add('hidden');
        scoreEl.innerHTML = '';
        heardEl.textContent = `Listening in ${c.name}... speak clearly!`;
        isListening = true;
        micBtn.classList.add('listening');
        micBtn.textContent = '⏹ Listening... (Tap to stop)';

        Audio.startListening({
          lang: session.lang,
          onInterim(txt) {
            heardEl.textContent = `Hearing: "${txt}"`;
          },
          onResult(alts) {
            const evalRes = Audio.evaluatePronunciation(q.fr, alts, session.lang);
            renderWordTokens(evalRes.wordResults);
            heardEl.textContent = `I heard: "${evalRes.transcript}"`;
            if (evalRes.passed) {
              scoreEl.innerHTML = `<span class="speak-score-pill pass">✅ ${evalRes.score}% Match — Clear ${c.name}!</span>`;
              resolveQuestion(true, `Pronunciation score: ${evalRes.score}%! ${q.explain || ''}`);
            } else {
              Audio.wrong();
              scoreEl.innerHTML = `<span class="speak-score-pill retry">🔄 ${evalRes.score}% Match — Try the orange words again!</span>`;
            }
          },
          onError(code, msg) {
            errEl.textContent = msg;
            errEl.classList.remove('hidden');
            heardEl.textContent = '';
          },
          onEnd() {
            isListening = false;
            micBtn.classList.remove('listening');
            micBtn.textContent = '🎙️ Tap to Speak Again';
          }
        });
      });

      let selfRecActive = false;
      recBtn.addEventListener('click', async () => {
        if (session.answered) return;
        errEl.classList.add('hidden');
        if (!selfRecActive) {
          const ok = await Audio.startSelfRecord(
            url => {
              selfAudioWrap.classList.remove('hidden');
              selfAudioWrap.innerHTML = `
                <audio controls src="${url}"></audio>
                <button type="button" class="btn-green" id="btn-self-pass">✅ Sounds Good — Pass!</button>
              `;
              selfAudioWrap.querySelector('#btn-self-pass').addEventListener('click', () => {
                resolveQuestion(true, `Self-checked speaking! ${q.explain || ''}`);
              });
            },
            msg => {
              errEl.textContent = msg;
              errEl.classList.remove('hidden');
            }
          );
          if (ok) {
            selfRecActive = true;
            recBtn.textContent = '⏹ Stop Recording';
          }
        } else {
          Audio.stopSelfRecord();
          selfRecActive = false;
          recBtn.textContent = '📼 Offline Record & Compare';
        }
      });

      box.append(wordsWrap, meaning, micBtn, heardEl, scoreEl, errEl, subActions, selfAudioWrap);
      stage.appendChild(box);
    }
  }

  function checkAnswer() {
    if (!session || session.answered) return;
    const q = session.queue[0];
    let ok = false;
    let accentNote = '';

    if (q.type === 'choice' || q.type === 'listen') {
      ok = session.currentAnswer === q.answer;
    } else if (q.type === 'build') {
      const userStr = normalize((session.currentAnswer || []).join(' '));
      const targetStr = normalize(q.answer.join(' '));
      ok = userStr === targetStr;
    } else if (q.type === 'type') {
      const userNorm = normalize(session.currentAnswer);
      const validList = (q.accept || [q.answer]).map(normalize);
      if (validList.includes(userNorm)) {
        ok = true;
      } else if (session.courseId === 'fr' && validList.map(stripAccents).includes(stripAccents(userNorm))) {
        ok = true;
        accentNote = ` (Pay attention to the accent: "${q.answer}")`;
      }
    }

    const correctDisplay = Array.isArray(q.answer) ? q.answer.join(' ') : q.answer;
    const detail = ok
      ? ((q.explain || 'Great job!') + accentNote)
      : `Correct answer: ${correctDisplay}${q.explain ? ' — ' + q.explain : ''}`;

    const toSpeak = q.fr || (session.courseId === 'fr' && q.en ? correctDisplay : (session.courseId === 'en' ? correctDisplay : ''));
    if (toSpeak && toSpeak.length < 110) setTimeout(() => Audio.speak(toSpeak, false, session.lang), 140);

    resolveQuestion(ok, detail);
  }

  function resolveQuestion(isCorrect, detailText) {
    const q = session.queue[0];
    const sig = qSignature(q);
    session.answered = true;
    state.totalAnswered++;

    const isFirstTry = !session.firstTrySeen.has(sig);
    session.firstTrySeen.add(sig);

    const footer = $('lesson-footer');
    $('feedback-box').classList.remove('hidden');
    $('btn-check').classList.add('hidden');
    $('btn-skip').classList.add('hidden');
    $('btn-continue').classList.remove('hidden');

    if (isCorrect) {
      state.totalCorrect++;
      if (isFirstTry) session.firstTryCorrect++;
      session.doneCount++;
      session.combo++;
      session.bestCombo = Math.max(session.bestCombo, session.combo);
      session.queue.shift();
      removeMistake(q);
      Audio.correct();

      footer.classList.add('correct');
      $('feedback-icon').textContent = '✓';
      $('feedback-title').textContent = session.combo >= 3 ? `Awesome! 🔥 ${session.combo} in a row!` : 'Correct!';
      $('feedback-detail').textContent = detailText;
    } else {
      session.combo = 0;
      if (!state.relaxedHearts) session.hearts = Math.max(0, session.hearts - 1);
      addMistake(q);
      session.queue.push(session.queue.shift());
      Audio.wrong();

      footer.classList.add('wrong');
      $('feedback-icon').textContent = '✕';
      $('feedback-title').textContent = 'Not quite — we’ll retry this one!';
      $('feedback-detail').textContent = detailText;
    }

    saveState();
    updateLessonTop();
  }

  function finishLesson() {
    lessonScreen.classList.add('hidden');
    const today = todayStr();
    if (state.lastDate !== today) {
      state.streak = state.lastDate ? state.streak + 1 : 1;
      state.lastDate = today;
    } else if (state.streak === 0) {
      state.streak = 1;
    }

    const acc = Math.round((session.firstTryCorrect / Math.max(1, session.totalInitial)) * 100);
    const bonus = acc === 100 ? 10 : (acc >= 80 ? 5 : 0);
    const earnedXP = session.baseXP + bonus;
    state.xp += earnedXP;
    state.todayXP += earnedXP;
    if (session.lessonId) {
      state.completedLessons[session.lessonId] = (state.completedLessons[session.lessonId] || 0) + 1;
    }
    saveState();
    renderAll();

    Audio.fanfare();
    $('complete-title').textContent = acc === 100 ? 'Perfect Score! 🌟' : 'Lesson Complete!';
    $('complete-sub').textContent = `${session.title} · Today: ${state.todayXP}/60 XP`;
    $('cs-xp').textContent = `+${earnedXP}`;
    $('cs-acc').textContent = `${acc}%`;
    $('cs-combo').textContent = `${session.bestCombo}x`;
    completeModal.classList.remove('hidden');
  }

  $('btn-check').addEventListener('click', checkAnswer);
  $('btn-skip').addEventListener('click', () => {
    if (!session || session.answered) return;
    resolveQuestion(false, `Skipped — correct answer: ${Array.isArray(session.queue[0].answer) ? session.queue[0].answer.join(' ') : (session.queue[0].answer || 'Match all pairs')}`);
  });
  $('btn-continue').addEventListener('click', () => {
    Audio.stopListening();
    Audio.stopSelfRecord();
    if (!state.relaxedHearts && session.hearts <= 0) {
      alert('Out of hearts! Switch on "No-Stress Hearts" or try again.');
      lessonScreen.classList.add('hidden');
      renderAll();
      return;
    }
    renderCurrentQuestion();
  });
  $('btn-exit-lesson').addEventListener('click', () => {
    Audio.stopListening();
    Audio.stopSelfRecord();
    lessonScreen.classList.add('hidden');
    session = null;
    renderAll();
  });
  $('btn-complete-done').addEventListener('click', () => {
    completeModal.classList.add('hidden');
    session = null;
  });

  document.addEventListener('keydown', e => {
    if (lessonScreen.classList.contains('hidden') || !session) return;
    if (e.key === 'Escape') {
      Audio.stopListening();
      Audio.stopSelfRecord();
      lessonScreen.classList.add('hidden');
      session = null;
      renderAll();
      return;
    }
    if (e.key === 'Enter') {
      e.preventDefault();
      if (session.answered) $('btn-continue').click();
      else if (!$('btn-check').disabled && !$('btn-check').classList.contains('hidden')) checkAnswer();
      return;
    }
    if (!session.answered && ['1', '2', '3', '4'].includes(e.key)) {
      const q = session.queue[0];
      if (q && (q.type === 'choice' || q.type === 'listen')) {
        const btns = document.querySelectorAll('#q-stage .choice-btn');
        const idx = Number(e.key) - 1;
        if (btns[idx]) btns[idx].click();
      }
    }
  });

  function allQuestionsFromCourse(unitIds) {
    const out = [];
    for (const u of course().data.UNITS) {
      if (unitIds && !unitIds.includes(u.id)) continue;
      for (const l of u.lessons) out.push(...l.questions);
    }
    return out;
  }

  $('btn-quick-start').addEventListener('click', () => {
    for (const u of course().data.UNITS) {
      for (const l of u.lessons) {
        if (!state.completedLessons[l.id]) {
          startLesson(l.id, `${u.title} — ${l.title}`, l.questions, l.xp);
          return;
        }
      }
    }
    const mix = shuffle(allQuestionsFromCourse(null)).slice(0, 10);
    startLesson(null, `${course().name} Mixed Review`, mix, 40);
  });

  function launchVerbBlitz() {
    const c = course();
    const pool = allQuestionsFromCourse(c.blitzUnits).filter(q => q.type !== 'match' && q.type !== 'speak');
    const picked = shuffle(pool).slice(0, 8);
    startLesson(null, c.blitzBtnLabel, picked, 35);
  }
  $('btn-blitz').addEventListener('click', launchVerbBlitz);
  $('btn-practice-verbs').addEventListener('click', launchVerbBlitz);

  function launchSpeakingCoach() {
    const c = course();
    const pool = allQuestionsFromCourse(null).filter(q => q.type === 'speak');
    const picked = shuffle(pool).slice(0, Math.min(8, pool.length));
    startLesson(null, c.speakBtnLabel, picked, 40);
  }
  $('btn-speak-coach-home').addEventListener('click', launchSpeakingCoach);
  $('btn-practice-speak').addEventListener('click', launchSpeakingCoach);

  $('btn-practice-mistakes').addEventListener('click', () => {
    const list = currentMistakes();
    if (list.length === 0) return;
    const picked = shuffle(list).slice(0, 8);
    startLesson(null, `🎯 ${course().name} Mistake Crusher`, picked, 30, true);
  });

  $('btn-practice-mix').addEventListener('click', () => {
    const c = course();
    const pool = c.id === 'en'
      ? allQuestionsFromCourse(['en_u3', 'en_u6', 'en_u7', 'en_u8'])
      : allQuestionsFromCourse(null);
    const picked = shuffle(pool).slice(0, 10);
    startLesson(null, `🔀 ${c.practiceMixTitle}`, picked, 40);
  });

  $('btn-reset-progress').addEventListener('click', () => {
    if (!confirm('Reset all local XP, streaks, and completed lessons for Matt?')) return;
    state = defaultState();
    saveState();
    applyCourseTheme();
    renderGrammar();
    renderAll();
  });

  // Boot!
  applyCourseTheme();
  renderGrammar();
  renderAll();
})();
