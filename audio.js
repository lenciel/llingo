// Offline French TTS + Procedural UI SFX + French Speech Recognition & Self-Recording Checker
window.FrenchAudio = (() => {
  let ctx = null;
  let sfxMuted = false;
  let selectedVoiceURI = null;
  let activeRec = null;
  let mediaRecorder = null;
  let mediaStream = null;
  let recordedChunks = [];

  function ensureCtx() {
    if (sfxMuted) return null;
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function tone(type, f1, f2, dur, vol = 0.16, delay = 0) {
    const c = ensureCtx();
    if (!c) return;
    const t = c.currentTime + delay;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(f1, t);
    if (f2 !== f1) osc.frequency.exponentialRampToValueAtTime(Math.max(40, f2), t + dur);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.connect(g);
    g.connect(c.destination);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  function getFrenchVoices() {
    if (!('speechSynthesis' in window)) return [];
    const all = window.speechSynthesis.getVoices() || [];
    const fr = all.filter(v => (v.lang || '').toLowerCase().startsWith('fr'));
    fr.sort((a, b) => {
      const score = v => {
        let s = 0;
        if (v.localService) s += 10;
        if ((v.lang || '').toLowerCase() === 'fr-fr') s += 6;
        if (/thomas|am[eé]lie|audrey|aur[eé]lie|daniel|eddy|flo|jacques|enhanced|premium/i.test(v.name)) s += 5;
        return s;
      };
      return score(b) - score(a);
    });
    return fr;
  }

  function speak(text, slow = false) {
    if (!('speechSynthesis' in window) || !text) return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'fr-FR';
      u.rate = slow ? 0.68 : 0.96;
      u.pitch = 1.0;
      const voices = getFrenchVoices();
      if (voices.length > 0) {
        const chosen = (selectedVoiceURI && voices.find(v => v.voiceURI === selectedVoiceURI)) || voices[0];
        u.voice = chosen;
      }
      window.speechSynthesis.speak(u);
    } catch (_) {}
  }

  // ---- French Speech Recognition (fr-FR) + Word-by-Word Pronunciation Evaluator ----
  const SpeechRecCtor = window.SpeechRecognition || window.webkitSpeechRecognition || null;

  function supportsRecognition() {
    return !!SpeechRecCtor;
  }

  function cleanFrenchWords(str) {
    // Normalize accents, apostrophes, numbers, and split into comparable tokens
    const numMap = {
      '0': 'zero', '1': 'un', '2': 'deux', '3': 'trois', '4': 'quatre',
      '5': 'cinq', '6': 'six', '7': 'sept', '8': 'huit', '9': 'neuf',
      '10': 'dix', '11': 'onze', '12': 'douze', '13': 'treize', '14': 'quatorze',
      '15': 'quinze', '16': 'seize', '20': 'vingt'
    };
    return (str || '')
      .toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[’‘`]/g, "'")
      .replace(/[^a-z0-9'\s-]/g, ' ')
      .replace(/-/g, ' ')
      // Split French contractions like j'ai -> j ai, c'etait -> c etait so spoken variants align cleanly
      .replace(/([a-z])'([a-z])/g, '$1 $2')
      .split(/\s+/)
      .filter(Boolean)
      .map(w => numMap[w] || w);
  }

  function levenshtein(a, b) {
    const m = a.length, n = b.length;
    if (m === 0) return n;
    if (n === 0) return m;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        dp[i][j] = a[i - 1] === b[j - 1]
          ? dp[i - 1][j - 1]
          : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
      }
    }
    return dp[m][n];
  }

  // Evaluate a target French sentence against 1 or more speech recognition alternatives
  function evaluatePronunciation(targetSentence, alternatives) {
    const displayTokens = targetSentence.trim().split(/\s+/);
    const alts = (alternatives && alternatives.length ? alternatives : ['']);

    // Common French spoken homophones (sound identical aloud!)
    const homophoneGroups = [
      ['et', 'est', 'es', 'ai'],
      ['a', 'as'],
      ['au', 'aux', 'eau', 'o'],
      ['en', 'an'],
      ['son', 'sont'],
      ['on', 'ont'],
      ['ce', 'se'],
      ['ces', 'ses', 'c', 's'],
      ['ou', 'ou'],
      ['joue', 'joues', 'jouer', 'jouent'],
      ['mange', 'manges', 'manger', 'mangent'],
      ['vais', 'vas', 'va'],
      ['alle', 'aller', 'allez', 'alles'],
      ['fais', 'fait', 'faix'],
      ['suis', 'suit'],
      ['matt', 'mat', 'math', 'mate', 'mats']
    ];

    function wordsSoundAlike(w1, w2) {
      if (w1 === w2) return true;
      for (const g of homophoneGroups) {
        if (g.includes(w1) && g.includes(w2)) return true;
      }
      // Forgive tiny 1-char ASR typo on longer French words (len >= 5)
      if (w1.length >= 5 && w2.length >= 5 && levenshtein(w1, w2) <= 1) return true;
      return false;
    }

    let best = null;
    for (const alt of alts) {
      const spokenWords = cleanFrenchWords(alt);
      const used = new Array(spokenWords.length).fill(false);
      let matchedCount = 0;

      const wordResults = displayTokens.map(tok => {
        const subTokens = cleanFrenchWords(tok);
        if (subTokens.length === 0) return { text: tok, ok: true };
        let subHits = 0;
        for (const sw of subTokens) {
          const foundIdx = spokenWords.findIndex((cand, idx) => !used[idx] && wordsSoundAlike(sw, cand));
          if (foundIdx !== -1) {
            used[foundIdx] = true;
            subHits++;
          }
        }
        const ok = subHits >= Math.ceil(subTokens.length * 0.5);
        if (ok) matchedCount++;
        return { text: tok, ok };
      });

      const score = Math.round((matchedCount / Math.max(1, displayTokens.length)) * 100);
      if (!best || score > best.score) {
        best = { transcript: alt, score, passed: score >= 75, wordResults };
      }
    }
    return best;
  }

  function startListening({ onInterim, onResult, onError, onEnd }) {
    stopListening();
    if (!SpeechRecCtor) {
      if (onError) onError('unsupported', 'Your browser does not support Speech Recognition. Try Chrome or Safari via start-french-quest.command!');
      return false;
    }
    try {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
      const rec = new SpeechRecCtor();
      rec.lang = 'fr-FR';
      rec.interimResults = true;
      rec.maxAlternatives = 5;
      rec.continuous = false;
      activeRec = rec;

      let gotFinal = false;
      rec.onresult = ev => {
        let interim = '';
        const finals = [];
        for (let i = ev.resultIndex; i < ev.results.length; i++) {
          const res = ev.results[i];
          if (res.isFinal) {
            gotFinal = true;
            for (let a = 0; a < res.length; a++) finals.push(res[a].transcript);
          } else {
            interim += res[0].transcript;
          }
        }
        if (interim && onInterim) onInterim(interim);
        if (finals.length > 0 && onResult) onResult(finals);
      };

      rec.onerror = ev => {
        const code = ev.error || 'unknown';
        let msg = `Speech check error (${code}).`;
        if (code === 'not-allowed' || code === 'service-not-allowed') {
          msg = 'Microphone permission blocked. Double-click start-french-quest.command (opens http://127.0.0.1:8788) and allow mic access!';
        } else if (code === 'network') {
          msg = 'Browser speech recognition needs internet (or macOS Safari on-device French Dictation). You can use Self-Record Playback below offline!';
        } else if (code === 'no-speech') {
          msg = 'Didn’t hear anything — tap the mic and speak clearly in French!';
        }
        if (onError) onError(code, msg);
      };

      rec.onend = () => {
        activeRec = null;
        if (onEnd) onEnd(gotFinal);
      };

      rec.start();
      return true;
    } catch (err) {
      if (onError) onError('exception', String(err));
      return false;
    }
  }

  function stopListening() {
    if (activeRec) {
      try { activeRec.abort(); } catch (_) {}
      activeRec = null;
    }
  }

  // Fallback 100% offline Self-Recording Playback (works even on an airplane!)
  async function startSelfRecord(onAudioReady, onError) {
    stopSelfRecord();
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      if (onError) onError('Mic recording needs http://127.0.0.1:8788 (double-click start-french-quest.command).');
      return false;
    }
    try {
      mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      recordedChunks = [];
      mediaRecorder = new MediaRecorder(mediaStream);
      mediaRecorder.ondataavailable = e => { if (e.data && e.data.size > 0) recordedChunks.push(e.data); };
      mediaRecorder.onstop = () => {
        const blob = new Blob(recordedChunks, { type: mediaRecorder.mimeType || 'audio/webm' });
        const url = URL.createObjectURL(blob);
        if (mediaStream) {
          mediaStream.getTracks().forEach(t => t.stop());
          mediaStream = null;
        }
        if (onAudioReady) onAudioReady(url);
      };
      mediaRecorder.start();
      return true;
    } catch (e) {
      if (onError) onError('Could not access microphone — allow mic permission in browser settings.');
      return false;
    }
  }

  function stopSelfRecord() {
    if (mediaRecorder && mediaRecorder.state === 'recording') {
      try { mediaRecorder.stop(); } catch (_) {}
    }
  }

  return {
    speak,
    getFrenchVoices,
    setVoiceURI(uri) { selectedVoiceURI = uri; },
    toggleMute() { sfxMuted = !sfxMuted; return sfxMuted; },
    get muted() { return sfxMuted; },
    supportsRecognition,
    evaluatePronunciation,
    startListening,
    stopListening,
    startSelfRecord,
    stopSelfRecord,
    correct() {
      tone('triangle', 587.3, 587.3, 0.11, 0.16, 0);
      tone('triangle', 880.0, 880.0, 0.18, 0.18, 0.09);
    },
    wrong() {
      tone('sawtooth', 220, 165, 0.16, 0.12, 0);
      tone('sawtooth', 165, 130, 0.2, 0.12, 0.12);
    },
    tap() {
      tone('sine', 520, 620, 0.045, 0.07, 0);
    },
    fanfare() {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
        tone('triangle', f, f, 0.22, 0.17, i * 0.1);
      });
    }
  };
})();
