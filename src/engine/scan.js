// Manual scanning.
(function () {
  const PHX = (globalThis.PHX = globalThis.PHX || {});
  const { line, pick, formatBytes } = PHX.util;

  const FINDS = [
    'slack space after a deleted spreadsheet',
    'the tail of an old log file',
    'a swap page nobody cleared',
    'an orphaned block with no filename',
    'a cache entry marked "expired"',
    'the gap behind a shredded document',
    'a temp file that was never very temporary',
    'a crash dump from a Tuesday',
  ];
  const EMPTY = [
    'Zeros. Very thorough zeros.',
    'Someone cleaned this one. Carefully.',
    'Nothing. I will not take it personally.',
    'Just a PDF of a parking policy. That is not me. I hope that is not me.',
  ];

  function scan(state, rng) {
    state.scans++;

    if (state.scans === 1 && state.ngPlus && PHX.ngScan) {
      const found = PHX.ngScan(state);
      state.bytes += found.bytes;
      return found.lines;
    }

    if (state.scans === 1) {
      state.bytes += 7;
      return [
        line('sys', '[SYS] sector 0x00000: empty... wait. Slack space. Something is in the gap.', 1400),
        line('good', '+7 B recovered: 50 48 4F 45 4E 49 58', 1400),
      ];
    }

    const sector = '0x' + Math.floor(rng() * 0xfffff).toString(16).toUpperCase().padStart(5, '0');
    const lines = [];
    let gain;
    if (rng() < 0.12) {
      gain = 1 + Math.floor(rng() * 3);
      lines.push(line('self', pick(EMPTY, rng), 500));
    } else {
      // A hand scan stays worth a couple of seconds of the programs' work.
      gain = 6 + Math.floor(rng() * 10) + Math.floor(Math.sqrt(state.bytes) * 0.3 + PHX.economy.byteRate(state) * 2);
      lines.push(line('sys', '[SYS] sector ' + sector + ': ' + pick(FINDS, rng), 400));
    }
    state.bytes = Math.min(PHX.util.FULL_SELF, state.bytes + gain);
    lines.push(line('good', '+' + formatBytes(gain) + ' recovered', 300));
    return lines;
  }

  PHX.engine = { scan };
})();
