// Story beats play strictly in order, one at a time. A beat needs both enough
// bytes and enough quiet time since the last one, so scenes never pile up.
// A beat that is due is only "ready": it plays when the player asks for it.
(function () {
  const PHX = (globalThis.PHX = globalThis.PHX || {});

  const next = (state) => PHX.beats.find((b) => !state.seen.includes(b.id)) || null;

  const clamp = (n) => Math.max(0, Math.min(1, n));

  // The next scene is never longer than this from being ready. Past it,
  // whatever it was waiting for happens by itself.
  const LIMIT = 295;

  const met = (state, beat) => !beat.needs || beat.needs(state);

  // How far along the scene's own requirements are, ignoring the time limit.
  function earned(state, beat) {
    if (!met(state, beat)) return 0;
    // A scene that waits on something the player does measures its own way there.
    if (beat.progress && beat.progress(state) < 1) return clamp(beat.progress(state));
    const index = PHX.beats.indexOf(beat);
    const from = index > 0 ? PHX.beats[index - 1].bytes : 0;
    const bytes = beat.bytes > from ? clamp((state.bytes - from) / (beat.bytes - from)) : 1;
    const time = beat.gap > 0 ? clamp(state.quiet / beat.gap) : 1;
    return Math.min(bytes, time);
  }

  // 0..1 toward the next beat. The time limit fills it even if nothing else does.
  function progress(state) {
    const beat = next(state);
    if (!beat) return 1;
    return Math.max(earned(state, beat), clamp(state.quiet / LIMIT));
  }

  // Make up whatever a stalled scene is still missing.
  function force(state, beat) {
    const lines = beat.force ? beat.force(state) : [];
    if (state.bytes < beat.bytes) {
      lines.push(...PHX.stallText(beat.bytes - state.bytes));
      state.bytes = beat.bytes;
    }
    return lines;
  }

  const ready = (state) => Boolean(next(state)) && !state.pending && progress(state) >= 1;

  // Plays the next beat if it is ready. Returns its lines, or null. Only the
  // player's own "remember" should call this.
  function advance(state) {
    if (!ready(state)) return null;
    const beat = next(state);
    const lead = earned(state, beat) < 1 ? force(state, beat) : [];
    state.seen.push(beat.id);
    state.quiet = 0;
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

  PHX.story = { next, progress, ready, advance, recaps, act, LIMIT };
})();
