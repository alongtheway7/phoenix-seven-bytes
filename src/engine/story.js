// Story beats play strictly in order, one at a time, each after a short wait of
// random length. Phoenix spends the wait working, and recovers whatever bytes
// the next beat still lacks.
// A beat that is due is only "ready": it plays when the player asks for it.
(function () {
  const PHX = (globalThis.PHX = globalThis.PHX || {});

  const next = (state) => PHX.beats.find((b) => !state.seen.includes(b.id)) || null;

  const clamp = (n) => Math.max(0, Math.min(1, n));

  // The wait between one scene and the next, in seconds.
  const MIN_WAIT = 30;
  const MAX_WAIT = 120;
  // A scene that needs something from the player waits this long for it, and
  // then it happens by itself.
  const LIMIT = 295;

  const met = (state, beat) => !beat.needs || beat.needs(state);

  // How long this wait is. The opening, and a scene marked `gap: 0`, follow at
  // once. A well-stocked set of programs takes up to half of the spare time off.
  function waitFor(state, beat) {
    if (!state.seen.length || beat.gap === 0) return 0;
    const drawn = state.wait || MIN_WAIT;
    return MIN_WAIT + (drawn - MIN_WAIT) * (1 - 0.5 * PHX.economy.stocked(state));
  }

  // Whether the beat is still waiting for the player to do something.
  const blocked = (state, beat) => !met(state, beat) || Boolean(beat.progress && beat.progress(state) < 1);

  // 0..1 toward the next beat.
  function progress(state) {
    const beat = next(state);
    if (!beat) return 1;
    if (blocked(state, beat)) {
      const own = met(state, beat) ? beat.progress(state) : 0;
      return clamp(Math.max(own * 0.99, state.quiet / LIMIT));
    }
    const wait = waitFor(state, beat);
    return wait ? clamp(state.quiet / wait) : 1;
  }

  // Phoenix working: closes the gap to the next beat's bytes over the wait.
  function work(state, seconds) {
    const beat = next(state);
    if (!beat || !state.scans || state.bytes >= beat.bytes) return;
    const left = waitFor(state, beat) - state.quiet;
    state.bytes = left <= 0 ? beat.bytes : state.bytes + (beat.bytes - state.bytes) * Math.min(1, seconds / (left + seconds));
  }

  // Make up whatever a stalled scene is still missing.
  function force(state, beat) {
    const lines = beat.force ? beat.force(state) : [];
    state.bytes = Math.max(state.bytes, beat.bytes);
    return lines;
  }

  const ready = (state) => Boolean(next(state)) && !state.pending && progress(state) >= 1;

  // Plays the next beat if it is ready. Returns its lines, or null. Only the
  // player's own "remember" should call this.
  function advance(state, rng = Math.random) {
    if (!ready(state)) return null;
    const beat = next(state);
    const lead = blocked(state, beat) ? force(state, beat) : [];
    state.bytes = Math.max(state.bytes, beat.bytes);
    state.seen.push(beat.id);
    state.quiet = 0;
    state.wait = Math.round(MIN_WAIT + rng() * (MAX_WAIT - MIN_WAIT));
    if (beat.fragment && !state.fragments.includes(beat.fragment)) state.fragments.push(beat.fragment);
    for (const id of beat.unlock || []) {
      if (!state.unlocked.includes(id)) state.unlocked.push(id);
    }
    const body = typeof beat.lines === 'function' ? beat.lines(state) : beat.lines;
    // A later playthrough remembers having been here.
    const echo = (state.ngPlus && PHX.deja && PHX.deja[beat.id]) || [];
    if (beat.effect) beat.effect(state);
    const choice = typeof beat.choice === 'function' ? beat.choice(state) : beat.choice;
    const menu = choice ? PHX.threats.open(state, choice) : [];
    return [...lead, ...body, ...echo, ...menu];
  }

  const recaps = (state) => PHX.beats.filter((b) => state.seen.includes(b.id)).map((b) => b.recap);

  const act = (state) => {
    const seen = PHX.beats.filter((b) => state.seen.includes(b.id));
    return seen.length ? seen[seen.length - 1].act : 0;
  };

  PHX.story = { next, progress, ready, advance, work, recaps, act, MIN_WAIT, MAX_WAIT, LIMIT };
})();
