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
    for (const k of ['bytes', 'cycles', 'trace', 'playSeconds', 'quiet', 'savedAt', 'scans', 'queueSeconds', 'hopCompiled', 'hopped']) {
      if (count(raw[k])) s[k] = raw[k];
    }
    const strings = (v) => (Array.isArray(v) ? v.filter((x) => typeof x === 'string') : []);
    s.seen = strings(raw.seen);
    s.fragments = strings(raw.fragments);
    s.unlocked = strings(raw.unlocked);
    if (Array.isArray(raw.on)) s.on = [...new Set(strings(raw.on))];
    for (const k of ['programs', 'upgrades']) {
      for (const [id, n] of Object.entries(raw[k] || {})) {
        if (/^[a-z]+$/.test(id) && count(n)) s[k][id] = Math.floor(n);
      }
    }
    s.history = strings(raw.history).slice(-HISTORY_LIMIT);
    if (Array.isArray(raw.log)) {
      s.log = raw.log
        .filter((l) => l && typeof l.type === 'string' && /^[a-z]+$/.test(l.type) && typeof l.text === 'string')
        .slice(-LOG_LIMIT)
        .map((l) => ({ type: l.type, text: l.text }));
    }
    if (raw.settings && SPEEDS.includes(raw.settings.speed)) s.settings.speed = raw.settings.speed;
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

  PHX.state = { defaults, sanitize, remember, addHistory, save, load, wipe, exportString, importString, SPEEDS, SAVE_KEY };
})();
