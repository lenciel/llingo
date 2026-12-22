// Dragon French Quest — Interactive Lesson Engine, Spaced Mistake Bank & Progress Tracker
(() => {
  const { UNITS, GRAMMAR_GUIDE } = window.FRENCH_CURRICULUM;
  const Audio = window.FrenchAudio;
  const STORAGE_KEY = 'dragon_french_quest_matt_v1';

  const todayStr = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  };

  function defaultState() {
    return {
      xp: 0,
      todayXP: 0,
      lastDate: '',
      streak: 0,
      completedLessons: {},
      mistakes: [], // stored question objects
      totalAnswered: 0,
      totalCorrect: 0,
      relaxedHearts: true
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const s = Object.assign(defaultState(), JSON.parse(raw));
      const today = todayStr();
      if (s.lastDate && s.lastDate !== today) {
        s.todayXP = 0;
        // Check if yesterday was practiced; if gap > 1 day, reset streak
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

  // DOM helpers
  const $ = id => document.getElementById(id);
  const unitsContainer = $('units-container');
  const grammarContainer = $('grammar-container');
  const lessonScreen = $('lesson-screen');
  const vocabModal = $('vocab-modal');
  const completeModal = $('complete-modal');

  // Shuffle helper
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

  // Populate offline French voices
  function populateVoices() {
    const sel = $('voice-select');
    const voices = Audio.getFrenchVoices();
    sel.innerHTML = '';
    if (voices.length === 0) {
      const opt = document.createElement('option');
      opt.textContent = 'Default Browser French (fr-FR)';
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
    Audio.setVoiceURI(voices[0].voiceURI);
  }
  if ('speechSynthesis' in window) {
    window.speechSynthesis.onvoiceschanged = populateVoices;
    populateVoices();
  }

  $('voice-select').addEventListener('change', e => Audio.setVoiceURI(e.target.value));
  $('btn-test-voice').addEventListener('click', () => Audio.speak('Bonjour Matt ! On va réussir le français !'));
  $('chk-relaxed').checked = state.relaxedHearts;
  $('chk-relaxed').addEventListener('change', e => {
    state.relaxedHearts = e.target.checked;
    saveState();
  });

  $('btn-sfx').addEventListener('click', () => {
    const m = Audio.toggleMute();
    $('btn-sfx').textContent = m ? '🔇' : '🔊';
  });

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

  // Render Header & Stats
  function renderHeader() {
    $('stat-streak').textContent = state.streak;
    $('stat-xp').textContent = state.xp;
    $('stat-today').textContent = state.todayXP;
    const pct = Math.min(100, Math.round((state.todayXP / 60) * 100));
    $('daily-bar-fill').style.width = pct + '%';
    $('daily-message').textContent = state.todayXP >= 60
      ? '🎉 Daily 15-minute goal smashed! Bonus XP unlocked for extra rounds.'
      : `Earn ${60 - state.todayXP} more XP today (about 2 short lessons) to hit your daily goal!`;

    const mCount = state.mistakes.length;
    const badge = $('mistakes-badge');
    badge.textContent = mCount;
    badge.classList.toggle('hidden', mCount === 0);

    $('mistakes-desc').textContent = mCount > 0
      ? `You have ${mCount} saved tricky question${mCount > 1 ? 's' : ''}. Clear them out to lock them in!`
      : 'Zero saved mistakes right now — keep playing lessons and any misses will collect here automatically.';
    $('btn-practice-mistakes').disabled = mCount === 0;

    $('ps-lessons').textContent = Object.keys(state.completedLessons).length;
    $('ps-total').textContent = state.totalAnswered;
    const acc = state.totalAnswered > 0 ? Math.round((state.totalCorrect / state.totalAnswered) * 100) : 0;
    $('ps-acc').textContent = acc + '%';
    $('ps-weak').textContent = mCount;
  }

  // Render Learn Path Units
  function renderUnits() {
    unitsContainer.innerHTML = '';
    for (const unit of UNITS) {
      const card = document.createElement('div');
      card.className = 'unit-card';
      card.innerHTML = `
        <div class="unit-header" style="background: linear-gradient(135deg, ${unit.color}, ${unit.darkColor});">
          <div class="uh-left">
            <div class="uh-icon">${unit.icon}</div>
            <div>
              <div class="uh-kicker">Unit ${unit.num}</div>
              <div class="uh-title">${unit.title}</div>
              <div class="uh-sub">${unit.subtitle}</div>
            </div>
          </div>
          <button class="btn-vocab" data-unit="${unit.id}">🔊 Vocab List (${unit.vocab.length})</button>
        </div>
        <div class="unit-body">
          <div class="unit-tip">💡 <b>CE Tip:</b> ${unit.tip}</div>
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
    $('vocab-modal-title').textContent = `${unit.icon} Unit ${unit.num}: ${unit.title}`;
    $('vocab-modal-tip').textContent = '💡 ' + unit.tip + ' (Tap any card to hear French pronunciation!)';
    const list = $('vocab-list');
    list.innerHTML = '';
    for (const item of unit.vocab) {
      const div = document.createElement('div');
      div.className = 'vocab-row';
      div.innerHTML = `<div><div class="vr-fr">${item.fr}</div><div class="vr-en">${item.en}</div></div><span>🔊</span>`;
      div.addEventListener('click', () => Audio.speak(item.fr));
      list.appendChild(div);
    }
    vocabModal.classList.remove('hidden');
  }
  $('btn-close-vocab').addEventListener('click', () => vocabModal.classList.add('hidden'));
  vocabModal.addEventListener('click', e => { if (e.target === vocabModal) vocabModal.classList.add('hidden'); });

  // Render Grammar Cheat-Sheet
  function renderGrammar() {
    grammarContainer.innerHTML = '';
    for (const sec of GRAMMAR_GUIDE) {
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
        el.addEventListener('click', () => Audio.speak(el.dataset.say));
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
    if (q.type === 'match') return; // don't bloat bank with full match boards
    const sig = qSignature(q);
    if (!state.mistakes.some(m => qSignature(m) === sig)) {
      state.mistakes.push(JSON.parse(JSON.stringify(q)));
      if (state.mistakes.length > 40) state.mistakes.shift();
    }
  }

  function removeMistake(q) {
    const sig = qSignature(q);
    state.mistakes = state.mistakes.filter(m => qSignature(m) !== sig);
  }

  function startLesson(lessonId, title, questions, baseXP, isMistakeMode = false) {
    session = {
      lessonId,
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

    const q = session.queue[0];
    const tagMap = {
      choice: 'MULTIPLE CHOICE',
      listen: 'LISTENING CHALLENGE',
      build: 'BUILD THE SENTENCE',
      type: 'TYPE IN FRENCH',
      match: 'MATCH THE PAIRS',
      speak: 'SPEAK & CHECK 🎙️'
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
      btnNormal.onclick = () => Audio.speak(q.fr, false);
      btnSlow.onclick = () => Audio.speak(q.fr, true);
      setTimeout(() => Audio.speak(q.fr, false), 150);
    } else if (q.type === 'speak') {
      stim.classList.remove('hidden');
      btnNormal.classList.remove('hidden');
      btnSlow.classList.remove('hidden');
      stimText.textContent = 'Listen first, then tap the mic & repeat aloud!';
      btnNormal.onclick = () => Audio.speak(q.fr, false);
      btnSlow.onclick = () => Audio.speak(q.fr, true);
      setTimeout(() => Audio.speak(q.fr, false), 160);
    } else if (q.fr && (q.type === 'choice')) {
      stim.classList.remove('hidden');
      btnNormal.classList.remove('hidden');
      btnSlow.classList.remove('hidden');
      stimText.textContent = q.fr;
      btnNormal.onclick = () => Audio.speak(q.fr, false);
      btnSlow.onclick = () => Audio.speak(q.fr, true);
      setTimeout(() => Audio.speak(q.fr, false), 120);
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
          // If option is French (when prompt was English), pronounce it on tap!
          if (q.en && !q.fr) Audio.speak(opt, false);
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
          const used = chosen.some(c => c.id === Number(el.dataset.id));
          el.classList.toggle('used', used);
        });
        session.currentAnswer = chosen.map(c => c.word);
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
          Audio.speak(item.word, false);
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
      inp.placeholder = 'Type your French answer here...';
      inp.autocomplete = 'off';
      inp.spellcheck = false;
      inp.addEventListener('input', () => {
        session.currentAnswer = inp.value;
        $('btn-check').disabled = inp.value.trim().length === 0;
      });
      stage.appendChild(inp);

      // French Accent Helper Keyboard
      const bar = document.createElement('div');
      bar.className = 'accent-bar';
      ['é', 'è', 'ê', 'à', 'ç', 'ô', 'ù', 'î', 'œ', "'"].forEach(ch => {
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
          Audio.speak(item.text, false);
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
      meaning.textContent = `Meaning: "${q.en}"`;

      const micBtn = document.createElement('button');
      micBtn.type = 'button';
      micBtn.className = 'mic-btn';
      micBtn.textContent = '🎙️ Tap to Speak French';

      const heardEl = document.createElement('div');
      heardEl.className = 'speak-heard';
      const scoreEl = document.createElement('div');
      const errEl = document.createElement('div');
      errEl.className = 'speak-error hidden';

      const subActions = document.createElement('div');
      subActions.className = 'speak-sub-actions';

      // 100% Offline Fallback: Record & Compare Myself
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
        // Skip politely without losing a heart or marking as a mistake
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
        heardEl.textContent = 'Listening in French... speak clearly!';
        isListening = true;
        micBtn.classList.add('listening');
        micBtn.textContent = '⏹ Listening... (Tap to stop)';

        Audio.startListening({
          onInterim(txt) {
            heardEl.textContent = `Hearing: "${txt}"`;
          },
          onResult(alts) {
            const evalRes = Audio.evaluatePronunciation(q.fr, alts);
            renderWordTokens(evalRes.wordResults);
            heardEl.textContent = `I heard: "${evalRes.transcript}"`;
            if (evalRes.passed) {
              scoreEl.innerHTML = `<span class="speak-score-pill pass">✅ ${evalRes.score}% Match — Great French pronunciation!</span>`;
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
      } else if (validList.map(stripAccents).includes(stripAccents(userNorm))) {
        ok = true;
        accentNote = ` (Pay attention to the accent: "${q.answer}")`;
      }
    }

    const correctDisplay = Array.isArray(q.answer) ? q.answer.join(' ') : q.answer;
    const detail = ok
      ? ((q.explain || 'Great job!') + accentNote)
      : `Correct answer: ${correctDisplay}${q.explain ? ' — ' + q.explain : ''}`;

    // Speak the French answer aloud for reinforcement!
    const toSpeak = q.fr || (q.en ? correctDisplay : '');
    if (toSpeak) setTimeout(() => Audio.speak(toSpeak, false), 140);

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
      // Push missed question back to end of lesson queue so Matt masters it!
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

  // Lesson Control Listeners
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

  // Keyboard shortcuts during lesson (1-4 for choices, Enter to Check/Continue, Esc to exit)
  document.addEventListener('keydown', e => {
    if (lessonScreen.classList.contains('hidden') || !session) return;
    if (e.key === 'Escape') {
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

  // Quick Launch Buttons (Next Lesson, Verb Blitz, Mistakes, Mixed CE Review)
  function allQuestionsFromUnits(unitIds) {
    const out = [];
    for (const u of UNITS) {
      if (unitIds && !unitIds.includes(u.id)) continue;
      for (const l of u.lessons) out.push(...l.questions);
    }
    return out;
  }

  $('btn-quick-start').addEventListener('click', () => {
    for (const u of UNITS) {
      for (const l of u.lessons) {
        if (!state.completedLessons[l.id]) {
          startLesson(l.id, `${u.title} — ${l.title}`, l.questions, l.xp);
          return;
        }
      }
    }
    // All completed → launch mixed CE review!
    const mix = shuffle(allQuestionsFromUnits(null)).slice(0, 10);
    startLesson(null, 'CE Level 1 Mixed Review', mix, 40);
  });

  function launchVerbBlitz() {
    const pool = allQuestionsFromUnits(['u2', 'u6', 'u7']).filter(q => q.type !== 'match');
    const picked = shuffle(pool).slice(0, 8);
    startLesson(null, '⚡ 2-Min Big 4 & 3-Tense Verb Blitz', picked, 35);
  }
  $('btn-blitz').addEventListener('click', launchVerbBlitz);
  $('btn-practice-verbs').addEventListener('click', launchVerbBlitz);

  function launchSpeakingCoach() {
    const pool = allQuestionsFromUnits(null).filter(q => q.type === 'speak');
    const picked = shuffle(pool).slice(0, 8);
    startLesson(null, '🎙️ CE Oral Speaking Coach', picked, 40);
  }
  $('btn-speak-coach-home').addEventListener('click', launchSpeakingCoach);
  $('btn-practice-speak').addEventListener('click', launchSpeakingCoach);

  $('btn-practice-mistakes').addEventListener('click', () => {
    if (state.mistakes.length === 0) return;
    const picked = shuffle(state.mistakes).slice(0, 8);
    startLesson(null, '🎯 Mistake Crusher Review', picked, 30, true);
  });

  $('btn-practice-mix').addEventListener('click', () => {
    const picked = shuffle(allQuestionsFromUnits(null)).slice(0, 10);
    startLesson(null, '🔀 Random CE Level 1 Mixed Mock', picked, 40);
  });

  $('btn-reset-progress').addEventListener('click', () => {
    if (!confirm('Reset all local XP, streaks, and completed lessons for Matt?')) return;
    state = defaultState();
    saveState();
    renderAll();
  });

  // Boot!
  renderGrammar();
  renderAll();
})();
