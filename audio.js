// Multi-Language Offline TTS (fr-FR & en-GB) + Procedural SFX + Speech Recognition & Self-Recording
window.FrenchAudio = (() => {
  let ctx = null;
  let sfxMuted = false;
  let currentLang = 'fr-FR'; // 'fr-FR' | 'en-GB'
  let selectedVoices = { 'fr-FR': null, 'en-GB': null };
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

  function setLanguage(lang) {
    currentLang = lang === 'en-GB' ? 'en-GB' : 'fr-FR';
  }

  function getLanguage() {
    return currentLang;
  }

  function getVoicesForLang(lang = currentLang) {
    if (!('speechSynthesis' in window)) return [];
    const all = window.speechSynthesis.getVoices() || [];
    const prefix = lang.slice(0, 2).toLowerCase();
    const filtered = all.filter(v => (v.lang || '').toLowerCase().startsWith(prefix));
    filtered.sort((a, b) => {
      const score = v => {
        let s = 0;
        if (v.localService) s += 10;
        const l = (v.lang || '').toLowerCase();
        if (l === lang.toLowerCase()) s += 8;
        if (prefix === 'fr' && /thomas|am[eé]lie|audrey|aur[eé]lie|eddy|flo|jacques|enhanced|premium/i.test(v.name)) s += 5;
        if (prefix === 'en' && /daniel|serena|kate|oliver|martha|arthur|jamie|enhanced|premium/i.test(v.name)) s += 5;
        return s;
      };
      return score(b) - score(a);
    });
    return filtered;
  }

  function speak(text, slow = false, langOverride = null) {
    if (!('speechSynthesis' in window) || !text) return;
    const lang = langOverride || currentLang;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lang;
      u.rate = slow ? 0.72 : 0.96;
      u.pitch = 1.0;
      const voices = getVoicesForLang(lang);
      if (voices.length > 0) {
        const uri = selectedVoices[lang];
        const chosen = (uri && voices.find(v => v.voiceURI === uri)) || voices[0];
        u.voice = chosen;
      }
      window.speechSynthesis.speak(u);
    } catch (_) {}
  }

  const SpeechRecCtor = window.SpeechRecognition || window.webkitSpeechRecognition || null;

  function supportsRecognition() {
    return !!SpeechRecCtor;
  }

  function cleanWords(str, lang = currentLang) {
    const frNums = {
      '0': 'zero', '1': 'un', '2': 'deux', '3': 'trois', '4': 'quatre',
      '5': 'cinq', '6': 'six', '7': 'sept', '8': 'huit', '9': 'neuf',
      '10': 'dix', '11': 'onze', '12': 'douze', '13': 'treize', '14': 'quatorze',
      '15': 'quinze', '16': 'seize', '20': 'vingt'
    };
    const enNums = {
      '0': 'zero', '1': 'one', '2': 'two', '3': 'three', '4': 'four',
      '5': 'five', '6': 'six', '7': 'seven', '8': 'eight', '9': 'nine',
      '10': 'ten', '11': 'eleven', '12': 'twelve', '13': 'thirteen'
    };
    const numMap = lang.startsWith('en') ? enNums : frNums;
    return (str || '')
      .toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[’‘`]/g, "'")
      .replace(/[^a-z0-9'\s-]/g, ' ')
      .replace(/-/g, ' ')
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

  function evaluatePronunciation(targetSentence, alternatives, lang = currentLang) {
    const displayTokens = targetSentence.trim().split(/\s+/);
    const alts = (alternatives && alternatives.length ? alternatives : ['']);

    const frHomophones = [
      ['et', 'est', 'es', 'ai'], ['a', 'as'], ['au', 'aux', 'eau', 'o'],
      ['en', 'an'], ['son', 'sont'], ['on', 'ont'], ['ce', 'se'], ['ces', 'ses', 'c', 's'],
      ['joue', 'joues', 'jouer', 'jouent'], ['mange', 'manges', 'manger', 'mangent'],
      ['vais', 'vas', 'va'], ['alle', 'aller', 'allez', 'alles'],
      ['fais', 'fait', 'faix'], ['suis', 'suit'], ['matt', 'mat', 'math', 'mate', 'mats']
    ];
    const enHomophones = [
      ['threw', 'through'], ['blew', 'blue'], ['knew', 'new'], ['won', 'one'],
      ['their', 'there', 'theyre'], ['its', 'it'], ['caught', 'court'], ['pass', 'past']
    ];
    const homophones = lang.startsWith('en') ? enHomophones : frHomophones;

    function wordsSoundAlike(w1, w2) {
      if (w1 === w2) return true;
      for (const g of homophones) {
        if (g.includes(w1) && g.includes(w2)) return true;
      }
      if (w1.length >= 5 && w2.length >= 5 && levenshtein(w1, w2) <= 1) return true;
      return false;
    }

    let best = null;
    for (const alt of alts) {
      const spokenWords = cleanWords(alt, lang);
      const used = new Array(spokenWords.length).fill(false);
      let matchedCount = 0;

      const wordResults = displayTokens.map(tok => {
        const subTokens = cleanWords(tok, lang);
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

  function startListening({ onInterim, onResult, onError, onEnd, lang = currentLang }) {
    stopListening();
    if (!SpeechRecCtor) {
      if (onError) onError('unsupported', 'Your browser does not support Speech Recognition. Try Chrome or Safari via start-french-quest.command!');
      return false;
    }
    try {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
      const rec = new SpeechRecCtor();
      rec.lang = lang;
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
          msg = 'Browser speech recognition needs internet (or macOS Safari on-device Dictation). You can use Self-Record Playback below offline!';
        } else if (code === 'no-speech') {
          msg = 'Didn’t hear anything — tap the mic and speak clearly!';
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
    setLanguage,
    getLanguage,
    getVoicesForLang,
    getFrenchVoices: () => getVoicesForLang('fr-FR'),
    setVoiceURI(uri, lang = currentLang) { selectedVoices[lang] = uri; },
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
