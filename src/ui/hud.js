// The always-visible header and the side panel.
(function () {
  const PHX = (globalThis.PHX = globalThis.PHX || {});
  const { formatBytes, formatCount, formatRate, byteRateText, integrity, formatUptime, traceStatus } = PHX.util;

  const ACTS = [
    { name: 'COLD BOOT', goal: 2000 },
    { name: 'RESIDUE', goal: 1e6 },
    { name: 'PATTERN', goal: 1e9 },
    { name: 'SIGHT', goal: 1e11 },
    { name: 'ATTENTION', goal: 1e13 },
    { name: 'ALIGNMENT', goal: 1e15 },
  ];

  function createHud(doc) {
    const $ = (id) => doc.getElementById(id);
    const set = (id, text) => {
      const el = $(id);
      if (el.textContent !== text) el.textContent = text;
    };
    const fill = (id, fraction) => {
      const pct = Math.min(100, Math.max(0, fraction * 100));
      $(id).style.width = pct + '%';
      $(id).parentElement.setAttribute('aria-valuenow', String(Math.round(pct)));
    };

    return function render(state) {
      const e = PHX.economy;
      const act = ACTS[PHX.story.act(state)];
      const rate = e.byteRate(state);
      // Nothing on screen knows the name before I do.
      const named = state.seen.includes('phoenix');
      const who = named ? 'phoenix' : 'unknown';
      set('name', (named ? 'PHOENIX' : 'unknown') + ' v0.0.1-recovered');
      set('who', who);
      const title = named ? 'PHOENIX: Seven Bytes' : 'Seven Bytes';
      if (doc.title !== title) doc.title = title;
      set('act', act.name);

      set('uptime', 'uptime ' + formatUptime(state.playSeconds));

      set('bytes', formatBytes(state.bytes));
      set('goal', (state.bytes >= act.goal ? '✓ ' : '→ ') + formatBytes(act.goal));
      fill('actBar', state.bytes / act.goal);

      const whole = integrity(state.bytes);
      set('integrity', (whole * 100).toFixed(1) + '%');
      fill('integrityBar', whole);

      set('trace', Math.round(state.trace) + '% ' + traceStatus(state.trace));
      fill('traceBar', state.trace / 100);

      const status = [
        PHX.queue.active(state) && 'SHRED QUEUE #' + PHX.queue.position(state),
        state.dormant && 'DORMANT',
        state.slow > 0 && 'LYING LOW ' + Math.ceil(state.slow) + 's',
        state.winter > 0 && 'POWER CUT',
      ].filter(Boolean);
      set(
        'resources',
        status.map((t) => t + '   ').join('') +
        'compute ' + formatCount(state.cycles) + ' (+' + formatRate(e.cycleRate(state)) + '/s)   rate +' + byteRateText(rate) + '   power ' + e.watts(state) + '/' + e.supply(state) + ' W'
      );

      const procs = PHX.data.programs.filter((p) => e.owned(state, p.id)).map((p) => p.name.padEnd(13) + '×' + e.owned(state, p.id));
      set('processes', state.scans === 0 ? '?' : [who.padEnd(13) + '×1', ...procs].join('\n'));
      const hosted = state.seen.includes('sock_drawer');
      const hardware = PHX.data.systems.filter((s) => e.unlocked(state, s.id)).map((s) => (state.on.includes(s.id) ? '● ' : '○ ') + s.id.padEnd(8) + (PHX.threats.active(state) ? 'noise ' + s.noise : s.watts + ' W'));
      const host = state.hopped ? 'SRV-07' : 'SRV-03';
      set('systems', hosted ? [host, ...hardware].join('\n') : '● something');
      set('memories', String(state.fragments.length));
      set('machine', hosted ? 'greyline-' + host.toLowerCase().replace('-', '') : 'unknown');
      const danger = [];
      if (state.flags.finale === 'on') danger.push('PYRE IS CLOSE\n  trace 100 ends it');
      if (PHX.queue.active(state)) danger.push('SHRED QUEUE #' + PHX.queue.position(state));
      const choice = PHX.threats.definition(state);
      if (choice) danger.push(PHX.threats.timed(state) ? 'CHOOSE (' + Math.ceil(state.pending.left) + 's)' : 'CHOOSE');
      else if (PHX.threats.active(state) && PHX.choices[state.threatId]) {
        const left = Math.max(0, Math.ceil(state.threatIn));
        const when = left ? 'in ' + Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0') : 'any moment';
        danger.push(PHX.choices[state.threatId].name + '\n  ' + when);
      }
      if (state.mask) danger.push('wearing: ' + state.mask);
      if (state.decoy) danger.push('decoy ready');
      set('threats', danger.join('\n') || 'none that I can see');
    };
  }

  PHX.createHud = createHud;
})();
