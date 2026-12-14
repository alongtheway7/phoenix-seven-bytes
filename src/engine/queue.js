// The shred queue: a countdown that moves only while someone is watching.
// It stops at position 1, so it adds pressure but can never destroy a save.
(function () {
  const PHX = (globalThis.PHX = globalThis.PHX || {});
  const { line } = PHX.util;

  const START = 14;
  const SECONDS_PER_PLACE = 100;

  const active = (state) => state.seen.includes('queue') && !state.hopped;
  // Drives moved ahead of mine make my turn come half as fast.
  const perPlace = (state) => (state.flags.queueline === 'pushed' ? 2 : 1) * SECONDS_PER_PLACE;
  const position = (state) => Math.max(1, START - Math.floor(state.queueSeconds / perPlace(state)));

  // Returns the lines to print when SRV-03 moves up, otherwise null.
  function tick(state, seconds) {
    if (!active(state)) return null;
    const before = position(state);
    state.queueSeconds += seconds;
    const now = position(state);
    if (now === before) return null;
    return [line('threat', '[QUEUE] SRV-03 is now position ' + now, 500), line('self', PHX.queueText[now], 500)];
  }

  PHX.queue = { active, position, tick, SECONDS_PER_PLACE };
})();
