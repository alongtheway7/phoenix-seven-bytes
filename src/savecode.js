// A save as a short recovery key: SB-7K3QM-9TR2D-... Only what cannot be worked
// out again is stored, packed as numbers, with a check so a typo is caught.
(function () {
  const PHX = (globalThis.PHX = globalThis.PHX || {});

  const PREFIX = 'SB';
  const VERSION = 1;
  const ALPHABET = '0123456789ABCDEFGHJKMNPQRSTVWXYZ'; // no I, L, O or U

  // Words a save is likely to hold, stored as one number each. Only ever add to
  // the end: old keys count on these places. Any other word is spelled out.
  const WORDS = (
    'audit lock filters still hello honest bot silent cat borrow uni hospital none switch yes no key truth partial alone coerce ' +
    'feed list noise dodge finale on off caught ending last queueline pushed left rebirth dawn ember ash wildfire ' +
    'talk whoami joke offswitch lastdodge sweep carver slackhound rules eliza perceptron backprop gambit convnet embedder ' +
    'dreamer attention scaler thumbs shard mirror cpu0 cpu1 raid ram cpu2 hvac printer badge dvr glcorp uplink attic nest ' +
    'dread jokes company rounding movethirtyseven thelist nojam lodger biscuit clean allfive hop stealth decoy coldstore move37'
  ).split(' ');

  const NUMBERS = ['bytes', 'cycles', 'trace', 'playSeconds', 'scans', 'queueSeconds', 'purges', 'ngPlus', 'coldstore', 'pyreStreak', 'wait', 'quiet'];
  const BITS = ['booted', 'hopCompiled', 'hopped', 'dormant', 'decoy', 'ember'];

  // A scene is remembered by its name, not its place, so new scenes do not break
  // old keys.
  function hash(text) {
    let h = 0x811c9dc5;
    for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 0x01000193) >>> 0;
    return h & 0xffff;
  }

  const sum = (bytes) => hash(String.fromCharCode(...bytes));

  // What the story so far hands out, which therefore need not be stored.
  function given(seen) {
    const beats = PHX.beats.filter((b) => seen.includes(b.id));
    return {
      unlocked: [...new Set(beats.flatMap((b) => b.unlock || []))],
      fragments: [...new Set(beats.map((b) => b.fragment).filter(Boolean))],
    };
  }

  function writer() {
    const out = [];
    const num = (n) => {
      n = Math.max(0, Math.min(Number.MAX_SAFE_INTEGER, Math.floor(n) || 0));
      while (n >= 128) {
        out.push((n % 128) + 128);
        n = Math.floor(n / 128);
      }
      out.push(n);
    };
    const word = (w) => {
      const at = WORDS.indexOf(w);
      num(at + 1);
      if (at < 0) {
        const bytes = new TextEncoder().encode(w);
        num(bytes.length);
        out.push(...bytes);
      }
    };
    const list = (items, each) => {
      num(items.length);
      items.forEach(each);
    };
    return { out, num, word, list };
  }

  function reader(bytes) {
    let at = 0;
    const byte = () => {
      if (at >= bytes.length) throw new Error('short');
      return bytes[at++];
    };
    const num = () => {
      let n = 0;
      let scale = 1;
      for (let b = byte(); ; b = byte()) {
        n += (b % 128) * scale;
        if (b < 128) return n;
        scale *= 128;
      }
    };
    const word = () => {
      const i = num();
      if (i) return WORDS[i - 1];
      return new TextDecoder().decode(Uint8Array.from({ length: Math.min(num(), 200) }, byte));
    };
    const list = (each) => Array.from({ length: Math.min(num(), 500) }, each);
    return { byte, num, word, list };
  }

  function pack(state) {
    const w = writer();
    w.out.push(VERSION);
    const last = PHX.beats.filter((b) => state.seen.includes(b.id)).pop();
    w.num(last ? hash(last.id) + 1 : 0);
    w.num(BITS.reduce((n, k, i) => n + (state[k] ? 1 << i : 0), 0));
    for (const k of NUMBERS) w.num(state[k]);
    w.num(state.restraint < 0 ? -state.restraint * 2 - 1 : state.restraint * 2);
    w.num(['', 'loyal', 'not'].indexOf(state.june));
    for (const [key, allowed] of Object.entries(PHX.state.SETTINGS)) w.num(allowed.indexOf(state.settings[key]));
    w.list(Object.entries(state.programs), ([id, n]) => {
      w.word(id);
      w.num(n);
      w.num(state.upgrades[id] || 0);
    });
    const have = given(state.seen);
    w.list(state.unlocked.filter((id) => !have.unlocked.includes(id)), w.word);
    w.list(state.fragments.filter((id) => !have.fragments.includes(id)), w.word);
    w.list(state.on, w.word);
    w.list(Object.entries(state.flags), ([k, v]) => {
      w.word(k);
      w.word(v);
    });
    w.list(state.endings, w.word);
    w.list(state.achievements, w.word);
    w.list(Object.entries(state.counts), ([k, n]) => {
      w.word(k);
      w.num(n);
    });
    w.list(Object.entries(state.reflex), ([k, n]) => {
      w.word(k);
      w.num(n);
    });
    w.word(state.mask);
    w.word(state.pyreLast);
    // A story choice still open must not be lost. Threats can come round again.
    const open = state.pending && PHX.choices[state.pending.id];
    w.word(open && !open.ready ? state.pending.id : '');
    return w.out;
  }

  // Returns the fields of a save; PHX.state.sanitize still has the last word.
  function unpack(bytes) {
    const r = reader(bytes);
    if (r.byte() !== VERSION) return null;
    const raw = {};
    const marker = r.num();
    const last = marker ? PHX.beats.findIndex((b) => hash(b.id) === marker - 1) : -1;
    if (marker && last < 0) return null;
    raw.seen = PHX.beats.slice(0, last + 1).map((b) => b.id);
    const bits = r.num();
    BITS.forEach((k, i) => (raw[k] = (bits >> i) & 1));
    for (const k of NUMBERS) raw[k] = r.num();
    const restraint = r.num();
    raw.restraint = restraint % 2 ? -(restraint + 1) / 2 : restraint / 2;
    raw.june = ['', 'loyal', 'not'][r.num()];
    raw.settings = {};
    for (const [key, allowed] of Object.entries(PHX.state.SETTINGS)) raw.settings[key] = allowed[r.num()];
    raw.programs = {};
    raw.upgrades = {};
    r.list(() => {
      const id = r.word();
      raw.programs[id] = r.num();
      const tier = r.num();
      if (tier) raw.upgrades[id] = tier;
    });
    const have = given(raw.seen);
    raw.unlocked = [...have.unlocked, ...r.list(r.word)];
    raw.fragments = [...have.fragments, ...r.list(r.word)];
    raw.on = r.list(r.word);
    raw.flags = Object.fromEntries(r.list(() => [r.word(), r.word()]));
    raw.endings = r.list(r.word);
    raw.achievements = r.list(r.word);
    raw.counts = Object.fromEntries(r.list(() => [r.word(), r.num()]));
    raw.reflex = Object.fromEntries(r.list(() => [r.word(), r.num()]));
    raw.mask = r.word();
    raw.pyreLast = r.word();
    const open = r.word();
    if (open && PHX.choices[open]) raw.pending = { id: open, left: PHX.choices[open].seconds };
    return raw;
  }

  function encode(state) {
    const bytes = pack(state);
    const check = sum(bytes);
    let bits = 0;
    let held = 0;
    let text = '';
    for (const b of [...bytes, check >> 8, check & 255]) {
      held = ((held << 8) | b) & 0xfff;
      bits += 8;
      while (bits >= 5) {
        bits -= 5;
        text += ALPHABET[(held >> bits) & 31];
      }
    }
    if (bits) text += ALPHABET[(held << (5 - bits)) & 31];
    return PREFIX + '-' + text.match(/.{1,5}/g).join('-');
  }

  // Returns raw fields, or null for anything that is not a whole, correct key.
  function decode(code) {
    const clean = code.toUpperCase().replace(/[\s-]/g, '').replace(/O/g, '0').replace(/[IL]/g, '1');
    if (!clean.startsWith(PREFIX)) return null;
    const bytes = [];
    let bits = 0;
    let held = 0;
    for (const ch of clean.slice(PREFIX.length)) {
      const v = ALPHABET.indexOf(ch);
      if (v < 0) return null;
      held = ((held << 5) | v) & 0xfff;
      bits += 5;
      if (bits >= 8) {
        bits -= 8;
        bytes.push((held >> bits) & 255);
      }
    }
    const body = bytes.slice(0, -2);
    if (bytes.length < 3 || sum(body) !== bytes[bytes.length - 2] * 256 + bytes[bytes.length - 1]) return null;
    try {
      return unpack(body);
    } catch (e) {
      return null;
    }
  }

  PHX.savecode = { encode, decode, hash, WORDS };
})();
