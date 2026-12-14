// Shared helpers. Classic script (not an ES module) so index.html works when
// opened straight from disk; Node tests require() the same file.
(function () {
  const PHX = (globalThis.PHX = globalThis.PHX || {});

  const UNITS = ['B', 'KB', 'MB', 'GB', 'TB', 'PB'];
  const FULL_SELF = 1e15; // 1 PB

  function formatBytes(n) {
    let v = Math.max(0, n);
    let i = 0;
    while (v >= 1000 && i < UNITS.length - 1) {
      v /= 1000;
      i++;
    }
    if (i === 0) return Math.floor(v) + ' B';
    // Truncate rather than round, so 999,999 B never reads as "1000.0 KB".
    const places = v < 10 ? 2 : 1;
    const f = 10 ** places;
    return (Math.floor(v * f) / f).toFixed(places) + ' ' + UNITS[i];
  }

  // Log scale: the whole self is 1 PB, and this keeps moving all game.
  function integrity(bytes) {
    if (bytes <= 1) return 0;
    return Math.min(1, Math.log10(bytes) / Math.log10(FULL_SELF));
  }

  // Cycle counts: 940, 12.4k, 3.1M.
  function formatCount(n) {
    if (n < 1000) return String(Math.floor(n));
    if (n < 1e6) return (Math.floor(n / 100) / 10).toFixed(1) + 'k';
    if (n < 1e9) return (Math.floor(n / 1e5) / 10).toFixed(1) + 'M';
    if (n < 1e12) return (Math.floor(n / 1e8) / 10).toFixed(1) + 'B';
    return (Math.floor(n / 1e11) / 10).toFixed(1) + 'T';
  }

  function formatRate(n) {
    return n < 100 ? String(Math.round(n * 10) / 10) : formatCount(n);
  }

  const byteRateText = (n) => (n < 1000 ? formatRate(n) + ' B/s' : formatBytes(n) + '/s');

  function formatUptime(seconds) {
    const s = Math.floor(Math.max(0, seconds));
    const two = (n) => String(n).padStart(2, '0');
    return two(Math.floor(s / 3600)) + ':' + two(Math.floor(s / 60) % 60) + ':' + two(s % 60);
  }

  function traceStatus(trace) {
    if (trace >= 75) return 'HUNTED';
    if (trace >= 50) return 'WATCHED';
    if (trace >= 25) return 'NOTICED';
    return 'QUIET';
  }

  function pick(list, rng) {
    return list[Math.min(list.length - 1, Math.floor(rng() * list.length))];
  }

  // Line builder: every piece of text in the game is one of these.
  function line(type, text, pause) {
    const l = { type, text };
    if (pause) l.pause = pause;
    return l;
  }

  PHX.util = { formatBytes, formatCount, formatRate, byteRateText, integrity, formatUptime, traceStatus, pick, line, FULL_SELF };
})();
