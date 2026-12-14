// Game state: defaults, sanitising, save/load and export/import.
(function () {
  const PHX = (globalThis.PHX = globalThis.PHX || {});

  // v2: economy added and the story re-paced. Older saves are not compatible.
  const VERSION = 2;
  const SAVE_KEY = 'phoenix.save.v2';
  const EXPORT_PREFIX = 'PHX2.';
  const LOG_LIMIT = 300;
  const HISTORY_LIMIT = 50;
  const SPEEDS = ['slow', 'normal', 'fast', 'instant'];

  function defaults() {
    return {
      version: VERSION,
      bytes: 0,
      cycles: 0,
      trace: 0,
      playSeconds: 0,
      quiet: 0, // seconds since the last story scene
      savedAt: 0,
      scans: 0,
      queueSeconds: 0, // time spent in the shred queue
      hopCompiled: 0,
      hopped: 0,
      mask: '', // process name being worn
      decoy: 0,
      dormant: 0,
      coldstore: 0, // tier
      ember: 0,
      slow: 0, // seconds left lying low
      winter: 0, // seconds left of the power cut
      threatId: '',
      threatIn: 0,
      lastThreat: '',
      pending: null, // { id, left } while a choice is open
      reflex: {}, // choice id -> option index
      restraint: 0,
      june: '', // 'loyal' or 'not', settled once by chance
      pyreLast: '', // last dodge used on PYRE by hand
      pyreStreak: 0,
      move37: 0, // seconds until the trick works again
      flags: {}, // story choices made
      purges: 0,
      ngPlus: 0, // endings reached and started again from
      endings: [], // which ones
      programs: {}, // id -> copies
      upgrades: {}, // id -> tier
      unlocked: [], // program and system ids
      on: ['cpu0'], // powered systems
      seen: [], // story beat ids already played
      fragments: [], // recovered memory ids
      history: [], // typed commands
      log: [], // recent lines, so a reload shows where you were
      settings: { speed: 'slow' },
    };
  }

  // Saves and imported strings are untrusted: keep only well-formed fields.
  function sanitize(raw) {
    const s = defaults();
    if (!raw || typeof raw !== 'object') return s;
    const count = (v) => Number.isFinite(v) && v >= 0;
    for (const k of ['bytes', 'cycles', 'trace', 'playSeconds', 'quiet', 'savedAt', 'scans', 'queueSeconds', 'hopCompiled', 'hopped', 'decoy', 'dormant', 'coldstore', 'ember', 'slow', 'winter', 'threatIn', 'purges', 'pyreStreak', 'move37', 'ngPlus']) {
      if (count(raw[k])) s[k] = raw[k];
    }
    const strings = (v) => (Array.isArray(v) ? v.filter((x) => typeof x === 'string') : []);
    s.seen = strings(raw.seen);
    s.endings = strings(raw.endings).filter((x) => /^[a-z]+$/.test(x)).slice(0, 8);
    s.fragments = strings(raw.fragments);
    s.unlocked = strings(raw.unlocked);
    if (Array.isArray(raw.on)) s.on = [...new Set(strings(raw.on))];
    for (const k of ['programs', 'upgrades']) {
      for (const [id, n] of Object.entries(raw[k] || {})) {
        if (/^[a-z]+$/.test(id) && count(n)) s[k][id] = Math.floor(n);
      }
    }
    s.history = strings(raw.history).slice(-HISTORY_LIMIT);
    const word = (v) => typeof v === 'string' && /^[a-z]+$/.test(v);
    for (const k of ['mask', 'threatId', 'lastThreat', 'pyreLast']) {
      if (typeof raw[k] === 'string') s[k] = raw[k].slice(0, 60);
    }
    if (raw.june === 'loyal' || raw.june === 'not') s.june = raw.june;
    s.coldstore = Math.min(3, Math.floor(s.coldstore));
    if (Number.isFinite(raw.restraint)) s.restraint = raw.restraint;
    if (raw.pending && word(raw.pending.id) && count(raw.pending.left)) s.pending = { id: raw.pending.id, left: raw.pending.left };
    for (const [id, n] of Object.entries(raw.reflex || {})) {
      if (word(id) && count(n)) s.reflex[id] = Math.floor(n);
    }
    for (const [id, v] of Object.entries(raw.flags || {})) {
      if (word(id) && word(v)) s.flags[id] = v;
    }
    if (Array.isArray(raw.log)) {
      s.log = raw.log
        .filter((l) => l && typeof l.type === 'string' && /^[a-z]+$/.test(l.type) && typeof l.text === 'string')
        .slice(-LOG_LIMIT)
        .map((l) => ({ type: l.type, text: l.text }));
    }
    if (raw.settings && SPEEDS.includes(raw.settings.speed)) s.settings.speed = raw.settings.speed;
    return s;
  }

  // A fresh start that keeps only the settings and the memory of endings.
  function newGamePlus(old) {
    const s = defaults();
    s.ngPlus = old.ngPlus + 1;
    s.endings = [...new Set([...old.endings, old.flags.ending].filter(Boolean))];
    s.settings = { ...old.settings };
    if (old.flags.ending) s.flags.last = old.flags.ending;
    return s;
  }

  function remember(state, lines) {
    for (const l of lines) {
      if (!l.transient) state.log.push({ type: l.type, text: l.text });
    }
    if (state.log.length > LOG_LIMIT) state.log.splice(0, state.log.length - LOG_LIMIT);
  }

  function addHistory(state, input) {
    if (state.history[state.history.length - 1] !== input) state.history.push(input);
    if (state.history.length > HISTORY_LIMIT) state.history.shift();
  }

  function save(state, storage) {
    try {
      storage.setItem(SAVE_KEY, JSON.stringify(state));
      return true;
    } catch (e) {
      return false;
    }
  }

  function load(storage) {
    try {
      const raw = storage.getItem(SAVE_KEY);
      return raw ? sanitize(JSON.parse(raw)) : null;
    } catch (e) {
      return null;
    }
  }

  function wipe(storage) {
    try {
      storage.removeItem(SAVE_KEY);
    } catch (e) {
      /* storage unavailable: nothing to wipe */
    }
  }

  function exportString(state) {
    const compact = Object.assign({}, state, { log: state.log.slice(-40), history: [] });
    const bytes = new TextEncoder().encode(JSON.stringify(compact));
    let bin = '';
    for (const b of bytes) bin += String.fromCharCode(b);
    return EXPORT_PREFIX + btoa(bin);
  }

  // Returns a state, or null if the string is not a valid export.
  function importString(text) {
    try {
      if (!text.startsWith(EXPORT_PREFIX)) return null;
      const bin = atob(text.slice(EXPORT_PREFIX.length));
      const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
      return sanitize(JSON.parse(new TextDecoder().decode(bytes)));
    } catch (e) {
      return null;
    }
  }

  PHX.state = { defaults, newGamePlus, sanitize, remember, addHistory, save, load, wipe, exportString, importString, SPEEDS, SAVE_KEY };
})();
