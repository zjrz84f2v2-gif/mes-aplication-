/* Level Up English — module audio (window.Sound). Script classique, sans dépendance.
   Voix (synthèse), écoute (reconnaissance), enregistrement local, petits effets sonores.
   À savoir : la dictée peut passer par les serveurs du navigateur (Apple, Google) ;
   l'enregistrement, lui, reste en mémoire et n'est ni envoyé ni stocké.
   Pas de « lookbehind » dans les regex : les anciens Safari refuseraient tout le script. */
(function () {
  'use strict';
  const synth = window.speechSynthesis && window.SpeechSynthesisUtterance ? window.speechSynthesis : null;
  const now = () => performance.now();
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const call = (f, a) => { if (typeof f === 'function') try { f(a); } catch (e) { console.error(e); } };
  const attempt = f => { try { return f(); } catch (e) { return undefined; } };

  /* ───────── Voix ───────── */
  // Voix fantaisie d'Apple : le nom peut être traduit, l'identifiant (voiceURI) reste en anglais.
  const FUN = /(^|[^a-z])(albert|bad ?news|bahh?|bells|boing|bubbles|cellos|deranged|fred|good ?news|hysterical|jester|junior|kathy|organ|princess|ralph|superstar|trinoids|whisper|wobble|zarvox)([^a-z]|$)/i;
  const ROBOT = /eloquence|(^|[^a-z])(eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley)([^a-z]|$)/i;
  const WOMAN = /female|kate|serena|martha|stephanie|samantha|karen|moira|tessa|fiona|catherine|susan|hazel|libby|sonia|allison|ava|zoe|nicky|zira|jenny|aria|victoria|matilda/i;
  const MAN = /(^|[^e])male|daniel|arthur|oliver|jamie|gordon|aaron|alex|rishi|george|ryan|nathan|evan|tom|lee|david|mark|guy/i;
  const lang = v => (v.lang || '').replace('_', '-');
  const id = v => v.name + ' ' + (v.voiceURI || '');
  const base = v => v.name.replace(/\s*\(.*$/, '').toLowerCase();
  const sex = v => WOMAN.test(v.name) ? 'f' : MAN.test(v.name) ? 'm' : '';
  const score = v => (/^en-GB/i.test(lang(v)) ? 40 : /^en-US/i.test(lang(v)) ? 30 : 15)
    + (/premium/i.test(id(v)) ? 9 : /enhanced|siri|natural/i.test(id(v)) ? 7 : 0)
    + (v.localService ? 4 : 0) + (sex(v) ? 1 : 0) - (ROBOT.test(id(v)) ? 100 : 0);
  const voices = () => (synth ? Array.from(synth.getVoices() || []) : [])
    .filter(v => /^en(-|$)/i.test(lang(v)) && !FUN.test(id(v))).sort((a, b) => score(b) - score(a));

  let chosen = null, waited = false;
  // Répartit A, B, C : voix différentes si possible, sinon même voix avec une autre hauteur.
  function cast() {
    const all = voices(), out = [];
    const mine = chosen && all.find(v => v.name === chosen || v.voiceURI === chosen);
    if (mine) out.push(mine);
    for (const v of all) if (!out.some(o => base(o) === base(v))) out.push(v);
    const good = out.slice(1).filter(v => !ROBOT.test(id(v)));
    const other = out[0] && sex(out[0]) && good.find(v => sex(v) && sex(v) !== sex(out[0]));
    if (other) { out.splice(out.indexOf(other), 1); out.splice(1, 0, other); }
    const pick = (i, pitch) => out[i] ? { v: out[i], pitch: 1 } : { v: out[0] || null, pitch };
    return { A: pick(0, 1), B: pick(1, 1.3), C: pick(2, 0.75) };
  }
  // Au démarrage la liste est souvent vide : on la guette 1 s au plus, une seule fois.
  async function ready() {
    for (let t = 0; t < 10 && !waited && !synth.getVoices().length; t++) await wait(100);
    waited = true;
  }

  /* ───────── Découpage par phrase (la synthèse se coupe parfois après ~15 s) ───────── */
  const ABBR = /(^|\s)(mr|mrs|ms|dr|prof|st|no|vs|etc|e\.g|i\.e|[a-z])\.$/i;
  function split(text, max) {
    const parts = [], out = [];
    let s = '';
    for (const w of String(text == null ? '' : text).trim().split(/\s+/)) {
      if (!w) continue;
      s += (s ? ' ' : '') + w;
      const full = /[.!?…]["'”’)]*$/.test(w) && !ABBR.test(s);
      if (full || (s.length > max * 0.6 && /[,;:]$/.test(w)) || s.length > max) { parts.push(s); s = ''; }
    }
    if (s) parts.push(s);
    for (const p of parts) {
      const last = out.length - 1;
      if (last >= 0 && out[last].length + p.length < max) out[last] += ' ' + p; else out.push(p);
    }
    return out;
  }

  /* ───────── Lecture : une seule tâche à la fois (cur) ───────── */
  let cur = null;
  function hush() { // coupe le moteur ; vrai s'il faut lui laisser un instant avant de reparler
    if (!synth) return false;
    const busy = synth.speaking || synth.pending;
    if (busy) synth.cancel();
    if (synth.paused) synth.resume();
    return busy;
  }
  function finish(job, ok) {
    if (!job || job.over) return;
    job.over = true; job.u = null; clearTimeout(job.t);
    if (cur === job) cur = null;
    call(job.o.onend, ok); job.res(ok);
  }
  function run(items, o) {
    stopPlay(); cancelListen(); if (rec) recStop();
    return new Promise(res => {
      const old = cur, job = { items, o, res, i: 0, line: -1, u: null, t: 0, paused: false };
      cur = job;
      const busy = hush() || !!old;
      finish(old, false);
      if (!synth || !items.length) return finish(job, false);
      // Appel direct si possible : iOS exige que la première lecture parte du geste.
      const go = () => busy ? later(job, 70) : step(job);
      if (waited || synth.getVoices().length) go(); else ready().then(go);
    });
  }
  function later(job, ms) { clearTimeout(job.t); if (cur === job && !job.paused) job.t = setTimeout(() => step(job), ms); }
  function step(job) {
    if (cur !== job || job.paused) return;
    const it = job.items[job.i];
    if (!it) return finish(job, true);
    if (it.line !== job.line) { job.line = it.line; call(job.o.onLine, it.line); if (cur !== job || job.paused) return; }
    const u = job.u = new SpeechSynthesisUtterance(it.text); // référence gardée, sinon onend peut se perdre
    const who = cast()[it.voice], rate = job.o.speed;
    if (who.v && !job.plain) u.voice = who.v;
    u.lang = who.v && !job.plain ? lang(who.v) : 'en-GB';
    u.rate = rate; u.pitch = who.pitch;
    let started = false, t0 = now();
    const max = 2500 + it.text.length * 90 / rate;
    const next = ms => {
      if (job.u !== u) return;
      job.u = null; clearTimeout(job.t);
      const n = job.items[++job.i];
      if (!n) return finish(job, true);
      const pause = Math.max(ms || 0, n.line !== it.line ? job.o.gap : 0);
      if (pause) later(job, pause); else step(job);
    };
    u.onstart = () => {
      if (job.u !== u || started) return;
      started = true; t0 = now();
      if (!job.started) { job.started = true; call(job.o.onstart); }
    };
    u.onend = () => next();
    u.onerror = e => {
      if (job.u !== u) return;
      // Voix indisponible : un second essai avec la voix anglaise par défaut.
      if (!job.plain && /unavailable|synthesis-failed/.test(e.error || '')) { job.plain = true; job.u = null; return later(job, 70); }
      finish(job, false);
    };
    // Garde-fou : lecture jamais partie → échec ; partie mais sans onend → on avance après la durée estimée.
    const watch = () => {
      if (job.u !== u) return;
      const el = now() - t0;
      if (!started && !synth.speaking) {
        if (el > (synth.pending ? 6000 : 2500)) { job.u = null; hush(); return finish(job, false); }
      } else if (el > max * (synth.speaking ? 1.5 : 1)) { hush(); return next(70); }
      job.t = setTimeout(watch, 250);
    };
    job.t = setTimeout(watch, 250);
    try { synth.speak(u); } catch (e) { finish(job, false); }
  }
  const speed = o => Math.min(2, Math.max(0.3, (o.rate || 1) * (o.slow ? 0.6 : 1)));
  const chunk = (text, voice, line, sp) => split(text, 160 * Math.min(1, sp)).map(t => ({ text: t, voice, line }));

  function say(text, o) {
    o = o || {}; const sp = speed(o);
    return run(chunk(text, /^[ABC]$/.test(o.voice) ? o.voice : 'A', 0, sp), { speed: sp, gap: 0, onstart: o.onstart, onend: o.onend });
  }
  function sayLines(lines, o) {
    o = o || {}; const sp = speed(o), names = [], items = [];
    (lines || []).forEach(([who, text], i) => {
      if (!names.includes(who)) names.push(who);
      const v = /^[ABC]$/.test(who) ? who : 'ABC'[names.indexOf(who) % 3];
      items.push(...chunk(text, v, i, sp));
    });
    return run(items, { speed: sp, gap: o.gap == null ? 350 : o.gap, onLine: o.onLine, onstart: o.onstart, onend: o.onend });
  }
  function stop() { stopPlay(); const job = cur; cur = null; hush(); finish(job, false); }
  // La pause native est peu fiable (Android, iOS) : on coupe, puis on reprend au début de la phrase.
  function pause() {
    if (!cur || cur.paused) return false;
    cur.paused = true; cur.u = null; clearTimeout(cur.t); hush();
    return true;
  }
  function resume() {
    if (!cur || !cur.paused) return false;
    cur.paused = false; later(cur, 70);
    return true;
  }

  /* ───────── Reconnaissance vocale ───────── */
  const SR = () => window.SpeechRecognition || window.webkitSpeechRecognition;
  const CODES = { 'not-allowed': 'denied', 'service-not-allowed': 'denied', 'no-speech': 'nospeech', network: 'network', aborted: 'aborted', 'language-not-supported': 'unsupported' };
  let ear = null;
  const cancelListen = () => { if (ear) ear.cancel(); };
  // « J'ai fini » : garde ce qui a déjà été entendu.
  const stopListen = () => { if (ear) ear.finish('aborted'); };

  function listen(o) {
    const { lang: lg = 'en-GB', continuous = false, maxMs = 12000, onpartial } = o || {};
    cancelListen(); stop();
    return new Promise(res => {
      let r = null, t = 0, quiet = 0, err = '', why = '', begun = false, over = false, alts = [];
      const end = (code, drop) => {
        if (over) return;
        over = true; clearTimeout(t); clearTimeout(quiet);
        if (ear === me) ear = null;
        if (r) { r.onstart = r.onaudiostart = r.onresult = r.onerror = r.onend = null; attempt(() => r.abort()); }
        const list = drop ? [] : alts;
        res({ ok: !!list.length, alts: list, text: list[0] || '', error: list.length ? null : code });
      };
      const me = ear = {
        cancel: () => end('aborted', true),
        finish: code => {
          if (over || why) return;
          why = code;
          if (!r) return end(code);
          clearTimeout(t); clearTimeout(quiet);
          t = setTimeout(() => end(code), 1500); // onend peut ne jamais venir
          attempt(() => r.stop());
        }
      };
      if (!SR()) return end('unsupported');
      const begin = () => { if (begun || why) return; begun = true; clearTimeout(t); t = setTimeout(() => me.finish('nospeech'), maxMs); };
      const open = again => {
        if (over) return;
        try {
          r = new (SR())();
          r.lang = lg; r.continuous = continuous; r.interimResults = true; r.maxAlternatives = 5;
          r.onstart = r.onaudiostart = begin;
          r.onresult = e => {
            begin(); alts = merge(e.results);
            if (!alts.length) return;
            call(onpartial, alts[0]);
            // iOS ne marque pas toujours la fin : on conclut après 2,5 s sans nouveau mot.
            if (!continuous && !why) { clearTimeout(quiet); quiet = setTimeout(() => me.finish('nospeech'), 2500); }
          };
          r.onerror = e => { err = CODES[e.error] || 'failed'; clearTimeout(t); t = setTimeout(() => end(err), 800); };
          r.onend = () => end(err || why || (begun ? 'nospeech' : 'failed'));
          r.start();
        } catch (e) {
          r = null;
          if (again) setTimeout(open, 300, false); else end('failed');
        }
      };
      // iOS en écran d'accueil : parfois aucun événement. On laisse le temps d'accepter le micro, puis on rend la main.
      t = setTimeout(() => end('failed'), Math.min(maxMs, 8000));
      if (rec) recStop().then(() => open(true)); else open(true); // jamais deux usages du micro
    });
  }
  // Assemble les segments ; la 1re proposition est la plus probable.
  function merge(results) {
    const segs = Array.from(results).map(s => Array.from(s).map(a => (a.transcript || '').trim()).filter(Boolean)).filter(s => s.length);
    const out = [];
    for (let k = 0; k < 5; k++) {
      let s = '';
      for (const g of segs) {
        const x = g[k] || g[0];
        s = s && x.toLowerCase().startsWith(s.toLowerCase() + ' ') ? x : (s + ' ' + x).trim(); // Android répète parfois le début
      }
      if (s && !out.includes(s)) out.push(s);
    }
    return out;
  }

  /* ───────── Enregistrement local ───────── */
  const canRecord = () => !!(window.MediaRecorder && navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
  let rec = null, clip = null, player = null, playing = null;
  const session = type => attempt(() => { if (navigator.audioSession) navigator.audioSession.type = type; });
  const release = s => { if (s) s.getTracks().forEach(t => t.stop()); session('auto'); }; // rend le haut-parleur normal sur iPhone
  function mime() {
    const mp4 = ['audio/mp4'], webm = ['audio/webm;codecs=opus', 'audio/webm'];
    const list = /Apple/.test(navigator.vendor) ? mp4.concat(webm) : webm.concat(mp4);
    return list.find(m => attempt(() => MediaRecorder.isTypeSupported(m))) || '';
  }
  async function recStart() {
    cancelListen(); stop(); recClear();
    if (!canRecord()) return { ok: false, error: 'unsupported' };
    const r = rec = { mr: null };
    let late = false, stream;
    try {
      session('play-and-record');
      const ask = navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
      ask.then(s => { if (late) release(s); }, () => {});
      let t;
      stream = await Promise.race([ask, new Promise((_, no) => { t = setTimeout(() => { late = true; no(new Error('timeout')); }, 20000); })]).finally(() => clearTimeout(t));
    } catch (e) {
      if (rec === r) { rec = null; session('auto'); }
      return { ok: false, error: /NotAllowed|Security/.test(e.name) ? 'denied' : 'failed' };
    }
    if (rec !== r) { stream.getTracks().forEach(t => t.stop()); if (!rec) session('auto'); return { ok: false, error: 'aborted' }; }
    try {
      const type = mime(), mr = new MediaRecorder(stream, type ? { mimeType: type } : undefined), bits = [];
      let t0 = now();
      r.done = new Promise(res => {
        let over = false;
        r.fin = drop => {
          if (over) return;
          over = true; clearTimeout(r.t); release(stream);
          if (rec === r) rec = null;
          const blob = new Blob(bits, { type: mr.mimeType || type || 'audio/mp4' });
          if (drop || !blob.size) return res({ ok: false, error: drop ? 'aborted' : 'failed' });
          clip = { url: URL.createObjectURL(blob), ms: Math.round(r.ms || now() - t0) };
          res({ ok: true, url: clip.url, ms: clip.ms });
        };
      });
      r.halt = () => {
        if (r.ms) return;
        r.ms = Math.max(1, now() - t0);
        clearTimeout(r.t); r.t = setTimeout(() => r.fin(), 2000);
        attempt(() => mr.stop());
      };
      mr.ondataavailable = e => { if (e.data && e.data.size) bits.push(e.data); };
      mr.onstop = () => r.fin(); // aussi en cas d'interruption (appel téléphonique…)
      mr.onerror = () => r.halt();
      mr.start();
      r.mr = mr; t0 = now();
      r.t = setTimeout(r.halt, 600000); // 10 min au plus : le micro ne reste jamais ouvert
      return { ok: true, error: null };
    } catch (e) {
      release(stream); rec = null;
      return { ok: false, error: 'failed' };
    }
  }
  function recStop() {
    const r = rec;
    if (!r) return Promise.resolve(clip ? { ok: true, url: clip.url, ms: clip.ms } : { ok: false, error: 'failed' });
    if (!r.mr) { rec = null; return Promise.resolve({ ok: false, error: 'aborted' }); } // autorisation encore en attente
    r.halt();
    return r.done;
  }
  function recClear() {
    stopPlay();
    const r = rec; rec = null;
    if (r && r.mr) { attempt(() => r.mr.stop()); r.fin(true); }
    if (clip) { URL.revokeObjectURL(clip.url); clip = null; }
  }
  function stopPlay() { if (playing) playing(false); }
  function recPlay() { // promesse : true si l'écoute est allée au bout
    if (rec || !clip) return Promise.resolve(false);
    cancelListen(); stop();
    return new Promise(res => {
      const a = player = player || new Audio();
      const t = setTimeout(() => done(true), clip.ms + 4000);
      const done = ok => {
        if (playing !== done) return;
        playing = null; clearTimeout(t); a.onended = a.onerror = null;
        attempt(() => a.pause()); a.removeAttribute('src'); res(ok);
      };
      playing = done;
      a.onended = () => done(true); a.onerror = () => done(false);
      a.src = clip.url;
      Promise.resolve(attempt(() => a.play())).catch(() => done(false));
    });
  }

  /* ───────── Effets sonores : [fréquence, début, durée, volume, onde] ───────── */
  const FX = {
    tap: [[620, 0, .05, .05]],
    good: [[659, 0, .12, .1], [988, .08, .2, .1]],
    bad: [[262, 0, .14, .08, 'triangle'], [220, .1, .2, .07, 'triangle']],
    done: [[523, 0, .14, .09], [659, .1, .14, .09], [784, .2, .32, .1]],
    level: [[523, 0, .14, .09], [659, .09, .14, .09], [784, .18, .14, .09], [1047, .27, .45, .11], [1319, .27, .45, .04]],
    badge: [[784, 0, .12, .08], [1175, .1, .16, .08], [1568, .2, .4, .06]],
    streak: [[440, 0, .1, .07, 'triangle'], [554, .08, .1, .08, 'triangle'], [659, .16, .1, .09, 'triangle'], [880, .24, .32, .1, 'triangle']]
  };
  let ctx = null, muted = false;
  function wake() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!ctx && AC) ctx = attempt(() => new AC()) || null;
    if (ctx && ctx.state !== 'running') { const p = attempt(() => ctx.resume()); return p && p.catch ? p.catch(() => {}) : null; }
    return null;
  }
  function fx(name) {
    if (muted || !FX[name] || rec || ear) return false; // pas de bip dans le micro
    const p = wake(), t = now();
    if (!ctx) return false;
    const play = () => {
      if (muted || ctx.state !== 'running' || now() - t > 400) return; // trop tard : mieux vaut le silence
      for (const [f, at, len, vol, wave] of FX[name]) {
        const s = ctx.currentTime + at + .005, osc = ctx.createOscillator(), g = ctx.createGain();
        osc.type = wave || 'sine'; osc.frequency.value = f;
        g.gain.setValueAtTime(.0001, s);
        g.gain.exponentialRampToValueAtTime(vol, s + .012);
        g.gain.exponentialRampToValueAtTime(.0001, s + len);
        osc.connect(g); g.connect(ctx.destination);
        osc.start(s); osc.stop(s + len + .02);
      }
    };
    if (p) p.then(play); else play();
    return true;
  }

  /* ───────── Déverrouillage (premier geste) et mise en veille ───────── */
  let unlocked = false;
  function unlock() {
    wake();
    if (unlocked || !synth) return;
    unlocked = true;
    if (cur || synth.speaking) return;
    const u = new SpeechSynthesisUtterance(' '); u.volume = 0;
    attempt(() => synth.speak(u));
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden) { cancelListen(); stop(); if (rec) recStop(); } });
  window.addEventListener('pagehide', () => { cancelListen(); stop(); recClear(); });

  window.Sound = {
    get canSpeak() { return !!synth; },
    get canListen() { return !!SR(); },
    get canRecord() { return canRecord(); },
    get speaking() { return !!cur && !cur.paused; },
    get paused() { return !!cur && cur.paused; },
    get listening() { return !!ear; },
    get muted() { return muted; },
    set muted(v) { muted = !!v; },
    voices, setVoice(name) { chosen = name || null; }, unlock,
    say, sayLines, stop, pause, resume, listen, stopListen, fx,
    record: { start: recStart, stop: recStop, play: recPlay, clear: recClear, get active() { return !!rec; } }
  };
})();
