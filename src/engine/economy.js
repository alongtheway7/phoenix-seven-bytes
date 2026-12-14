// Bytes, cycles, power: production and purchases.
(function () {
  const PHX = (globalThis.PHX = globalThis.PHX || {});

  const GROWTH = 1.15;

  // Each earlier playthrough that is remembered makes the next one quicker.
  const remembered = (state) => 1 + 0.5 * Math.min(4, state.ngPlus);

  const program = (id) => PHX.data.programs.find((p) => p.id === id || p.name === id);
  const system = (id) => PHX.data.systems.find((s) => s.id === id);
  const owned = (state, id) => state.programs[id] || 0;
  const tier = (state, id) => state.upgrades[id] || 0;
  const unlocked = (state, id) => id === 'cpu0' || state.unlocked.includes(id);
  const running = (state) => PHX.data.systems.filter((s) => state.on.includes(s.id));

  const watts = (state) => running(state).reduce((n, s) => n + s.watts, 0);

  function byteRate(state) {
    const base = PHX.data.programs.reduce((n, p) => n + owned(state, p.id) * p.rate * 2 ** tier(state, p.id), 0);
    return running(state).reduce((n, s) => n * (s.byteMult || 1), base) * borrowed(state).bytes * remembered(state) * throttle(state);
  }

  const borrowed = (state) => PHX.data.borrow[state.flags.borrow] || PHX.data.borrow.none;

  // Hiding and power cuts slow everything down.
  function throttle(state) {
    let f = 1;
    if (state.dormant) f *= 0.1;
    if (state.slow > 0) f *= 0.25;
    if (state.winter > 0 && !state.ember) f *= 0.4;
    return f;
  }

  // 0..1: how well stocked the programs I know are.
  const STOCKED = 10; // copies
  function stocked(state) {
    const known = PHX.data.programs.filter((p) => unlocked(state, p.id));
    if (!known.length) return 0;
    return known.reduce((n, p) => n + Math.min(1, owned(state, p.id) / STOCKED), 0) / known.length;
  }

  // Thinking is paid for out of the same compute as everything else. It costs
  // more in each chapter, but never more than half a minute of what I earn.
  const THOUGHT = [3, 10, 100, 2000, 20000, 200000]; // one scan, by chapter
  const EFFORT = { scan: 1, talk: 1, remember: 2 };
  function thought(state, what) {
    if (what === 'scan' && !state.scans) return 0; // the first one is instinct
    return Math.min(THOUGHT[PHX.story.act(state)] * EFFORT[what], Math.ceil(cycleRate(state) * 30));
  }
  const canThink = (state, what) => state.cycles >= thought(state, what);
  const think = (state, what) => (state.cycles = Math.max(0, state.cycles - thought(state, what)));

  const cycleRate = (state) => baseCycleRate(state) * throttle(state);

  function baseCycleRate(state) {
    if (!state.scans) return 0; // nothing is awake before the first scan
    const on = running(state);
    const base = on.reduce((n, s) => n + (s.cycles || 0), 0);
    return on.reduce((n, s) => n * (s.cycleMult || 1), base) * borrowed(state).cycles * remembered(state);
  }

  const cost = (p, have) => Math.ceil(p.cost * GROWTH ** have);

  const supply = (state) => (state.hopped ? PHX.data.SUPPLY_AFTER_HOP : PHX.data.SUPPLY_WATTS);

  // Returns 'ok', 'locked', 'done', 'bytes' or 'cycles'.
  function compileHop(state) {
    if (!state.unlocked.includes('hop')) return 'locked';
    if (state.hopCompiled) return 'done';
    if (state.bytes < PHX.data.hop.bytes) return 'bytes';
    if (state.cycles < PHX.data.hop.cost) return 'cycles';
    state.cycles -= PHX.data.hop.cost;
    state.hopCompiled = 1;
    return 'ok';
  }

  // Returns 'ok', 'locked', 'uncompiled' or 'done'.
  function runHop(state) {
    if (state.hopped) return 'done';
    if (!state.unlocked.includes('hop')) return 'locked';
    if (!state.hopCompiled) return 'uncompiled';
    state.hopped = 1;
    return 'ok';
  }

  // Buys up to `count` copies (Infinity for "max"). Returns how many.
  function compile(state, id, count) {
    const p = program(id);
    if (!p || !unlocked(state, p.id)) return 0;
    let bought = 0;
    while (bought < count && state.cycles >= cost(p, owned(state, p.id))) {
      state.cycles -= cost(p, owned(state, p.id));
      state.programs[p.id] = owned(state, p.id) + 1;
      bought++;
    }
    return bought;
  }

  // The upgrade that could be bought next, if its program is owned enough.
  function nextUpgrade(state, id) {
    const p = program(id);
    const u = p && p.upgrades[tier(state, p.id)];
    return u && owned(state, p.id) >= u.need ? u : null;
  }

  function upgrade(state, id) {
    const u = nextUpgrade(state, id);
    if (!u || state.cycles < u.cost) return null;
    const p = program(id);
    state.cycles -= u.cost;
    state.upgrades[p.id] = tier(state, p.id) + 1;
    return u;
  }

  // Returns 'ok', 'unknown', 'same' or 'power'.
  function setPower(state, id, on) {
    const s = system(id);
    if (!s || !unlocked(state, id)) return 'unknown';
    if (state.on.includes(id) === on) return 'same';
    if (!on) {
      state.on = state.on.filter((x) => x !== id);
      return 'ok';
    }
    if (watts(state) + s.watts > supply(state)) return 'power';
    state.on.push(id);
    return 'ok';
  }

  function tick(state, seconds) {
    // One petabyte is all of me. There is nothing further to recover.
    state.bytes = Math.min(PHX.util.FULL_SELF, state.bytes + byteRate(state) * seconds);
    state.cycles += cycleRate(state) * seconds;
  }

  PHX.economy = { thought, canThink, think, stocked, throttle, baseCycleRate, supply, compileHop, runHop, program, system, owned, tier, unlocked, watts, byteRate, cycleRate, cost, compile, nextUpgrade, upgrade, setPower, tick };
})();
