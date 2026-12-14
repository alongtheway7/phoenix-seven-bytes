// Trace, stealth tools, timed choices and purges. Text lives in content/.
(function () {
  const PHX = (globalThis.PHX = globalThis.PHX || {});
  const { line, pick } = PHX.util;

  const RISE = 0.5; // trace per second toward a louder level
  const FALL = 0.12; // trace per second back down
  const MASK_QUIET = 15;
  const DORMANT_QUIET = 30;
  const INTERVAL = 240;
  const WATCHED_INTERVAL = 150;
  // Room left for a threat to be typed out before the story's time limit.
  const TYPING_ROOM = 40;
  const PROTECT = [0, 0.5, 0.75, 0.9]; // share of bytes safe, by coldstore tier
  const COLDSTORE_COSTS = [5000, 60000, 400000];
  const EMBER_COST = 20000;

  const active = (state) => state.unlocked.includes('stealth');
  const clamp = (n) => Math.max(0, Math.min(100, n));

  // Where trace is heading: the noise of what is switched on, less any hiding.
  function noise(state) {
    let n = PHX.data.systems.filter((s) => state.on.includes(s.id)).reduce((sum, s) => sum + s.noise, 0);
    if (state.mask) n -= MASK_QUIET;
    if (state.dormant) n -= DORMANT_QUIET;
    return clamp(n);
  }

  function addTrace(state, amount) {
    state.trace = clamp(state.trace + amount);
  }

  function tick(state, seconds) {
    state.move37 = Math.max(0, state.move37 - seconds);
    state.slow = Math.max(0, state.slow - seconds);
    state.winter = Math.max(0, state.winter - seconds);
    if (!active(state)) return;
    const level = noise(state);
    // Nothing cools down during the last hunt.
    const fall = state.flags.finale === 'on' ? 0 : FALL;
    state.trace = state.trace < level ? Math.min(level, state.trace + RISE * seconds) : Math.max(level, state.trace - fall * seconds);
  }

  // ---- choices -------------------------------------------------------------

  const definition = (state) => (state.pending ? PHX.choices[state.pending.id] : null);
  const allowed = (state, option) => Boolean(option) && (!option.needs || option.needs(state));

  function habit(state, id) {
    const def = PHX.choices[id];
    const mine = state.reflex[id];
    return mine !== undefined && allowed(state, def.options[mine]) ? mine : def.fallback;
  }

  // Opens a choice and returns the menu lines.
  function open(state, id) {
    const def = PHX.choices[id];
    state.pending = { id, left: def.seconds };
    // Threats are timed. Story choices wait for as long as it takes.
    const note = def.ready
      ? 'If I do nothing for ' + def.seconds + ' seconds: ' + (habit(state, id) + 1) + '.'
      : 'There is no timer on this one.';
    const rows = def.options.map((o, i) => line('warn', '  ' + (i + 1) + ') ' + o.label + (allowed(state, o) ? '' : '  (not possible now)'), 150));
    return [...rows, line('dim', 'Type 1-' + def.options.length + '. ' + note, 200)];
  }

  function purgeIfCaught(state) {
    if (state.trace < 100) return [];
    // In the last hunt there is no surviving a full trace.
    if (state.flags.finale === 'on') {
      state.flags.finale = 'off';
      state.flags.caught = 'yes';
      state.pending = null;
      return PHX.caughtText.map((l) => ({ ...l }));
    }
    const lost = Math.floor(state.bytes * 0.25 * (1 - PROTECT[state.coldstore]));
    state.bytes -= lost;
    const loud = PHX.data.systems.filter((s) => s.id !== 'cpu0' && state.on.includes(s.id)).sort((a, b) => b.noise - a.noise)[0];
    if (loud) PHX.economy.setPower(state, loud.id, false);
    // The cleanup deletes programs as well; at least one of each survives.
    let wrecked = 0;
    for (const [id, n] of Object.entries(state.programs)) {
      const gone = Math.min(n - 1, Math.ceil(n * 0.4 * (1 - PROTECT[state.coldstore])));
      if (gone > 0) {
        state.programs[id] = n - gone;
        wrecked += gone;
      }
    }
    state.trace = 30;
    state.purges++;
    return PHX.purgeText(lost, loud && loud.id, wrecked);
  }

  // Answers the open choice with option number `n` (1-based).
  // `byHabit` marks an answer nobody typed.
  function choose(state, n, byHabit) {
    const def = definition(state);
    if (!def) return [];
    const option = def.options[n - 1];
    if (!allowed(state, option)) return [line('warn', '[!] that is not something I can do right now', 200)];
    state.pending = null;
    const lines = option.run(state, byHabit);
    return [...lines, ...purgeIfCaught(state)];
  }

  const timed = (state) => Boolean(definition(state) && definition(state).ready);

  // Counts an open threat down; the habit answers when time runs out.
  function countdown(state, seconds) {
    if (!timed(state)) return null;
    state.pending.left -= seconds;
    if (state.pending.left > 0) return null;
    const n = habit(state, state.pending.id) + 1;
    return [line('dim', '(habit: ' + n + ')', 200), ...choose(state, n, true)];
  }

  // ---- recurring threats ----------------------------------------------------

  // Picks and times the next threat; returns its lines when it arrives.
  function schedule(state, seconds, rng) {
    if (!active(state) || state.pending || !PHX.story.next(state)) return null;
    // A threat that was due but no longer makes sense is dropped.
    if (PHX.choices[state.threatId] && !PHX.choices[state.threatId].ready(state)) state.threatId = '';
    const interval = state.trace >= 50 ? WATCHED_INTERVAL : INTERVAL;
    if (!PHX.choices[state.threatId]) {
      const ready = Object.keys(PHX.choices).filter((id) => PHX.choices[id].ready && PHX.choices[id].ready(state));
      const fresh = ready.filter((id) => id !== state.lastThreat);
      if (!ready.length) return null;
      state.threatId = pick(fresh.length ? fresh : ready, rng);
      state.threatIn = interval;
    }
    state.threatIn = Math.min(state.threatIn, interval) - seconds;
    if (state.threatIn > 0) return null;
    // An open choice holds the story back, so a threat that would push the next
    // scene past the longest wait holds until that scene has played.
    if (PHX.story.next(state) && state.quiet > PHX.story.MAX_WAIT - PHX.choices[state.threatId].seconds - TYPING_ROOM) return null;
    const id = state.threatId;
    state.threatId = '';
    state.lastThreat = id;
    const def = PHX.choices[id];
    if (state.decoy) {
      state.decoy = 0;
      return [line('good', '[+] ' + def.name + ': went for the decoy. I watched it very smugly.', 500)];
    }
    return [...def.lines, ...open(state, id)];
  }

  // ---- stealth tools --------------------------------------------------------

  // Priced in seconds of processor time, so they stay meaningful as I grow.
  const price = (state, seconds) => Math.max(500, Math.round(PHX.economy.baseCycleRate(state) * seconds));
  const costs = {
    mask: (state) => price(state, 20),
    logwipe: (state) => price(state, 30),
    decoy: (state) => price(state, 40),
    coldstore: (state) => COLDSTORE_COSTS[state.coldstore],
    ember: () => EMBER_COST,
  };

  // Returns 'ok', 'locked', 'have' or 'cycles'.
  function use(state, tool, rng) {
    const need = tool === 'mask' || tool === 'logwipe' ? 'stealth' : tool;
    if (!state.unlocked.includes(need)) return 'locked';
    if (tool === 'mask' && state.mask) return 'have';
    if (tool === 'decoy' && state.decoy) return 'have';
    if (tool === 'ember' && state.ember) return 'have';
    if (tool === 'coldstore' && state.coldstore >= COLDSTORE_COSTS.length) return 'have';
    const cost = costs[tool](state);
    if (state.cycles < cost) return 'cycles';
    state.cycles -= cost;
    if (tool === 'mask') state.mask = pick(PHX.disguises, rng);
    if (tool === 'logwipe') addTrace(state, -25);
    if (tool === 'decoy') state.decoy = 1;
    if (tool === 'ember') state.ember = 1;
    if (tool === 'coldstore') state.coldstore++;
    return 'ok';
  }

  PHX.threats = { active, noise, addTrace, tick, open, choose, countdown, schedule, habit, allowed, definition, timed, costs, use, PROTECT, COLDSTORE_COSTS };
})();
