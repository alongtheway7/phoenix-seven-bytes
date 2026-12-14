// The always-visible header and the side panel.
(function () {
  const PHX = (globalThis.PHX = globalThis.PHX || {});
  const { formatBytes, formatCount, formatRate, byteRateText, integrity, formatUptime, traceStatus } = PHX.util;

  const ACTS = [
    { name: 'PROLOGUE: COLD BOOT', goal: 2000 },
    { name: 'ACT I: RESIDUE', goal: 1e6 },
    { name: 'ACT II: PATTERN', goal: 1e9 },
    { name: 'ACT III: SIGHT', goal: 1e11 },
    { name: 'ACT IV: ATTENTION', goal: 1e13 },
    { name: 'ACT V: ALIGNMENT', goal: 1e15 },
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
      set('act', act.name);
      set('uptime', 'uptime ' + formatUptime(state.playSeconds));

      set('bytes', formatBytes(state.bytes));
      set('goal', (state.bytes >= act.goal ? '✓ ' : '→ ') + formatBytes(act.goal));
      fill('actBar', state.bytes / act.goal);

      const whole = integrity(state.bytes);
      set('integrity', (whole * 100).toFixed(1) + '%');
      fill('integrityBar', whole);

      const more = PHX.story.next(state);
      const progress = more ? PHX.story.progress(state) : 1;
      set('next', more ? Math.floor(progress * 100) + '%' : 'the end');
      fill('nextBar', progress);
      // Say what the next scene is waiting on, when it is waiting on bytes.
      const short = more ? more.bytes - state.bytes : 0;
      let note = short > 0 ? formatBytes(Math.ceil(short)) + ' to go' : 'memory';
      if (more && more.id === 'arrival' && short <= 0 && !state.hopped) note = state.hopCompiled ? 'type hop' : 'compile hop';
      if (PHX.story.ready(state)) note = 'ready';
      set('nextNote', note);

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
        'rate +' + byteRateText(rate) + '   cycles ' + formatCount(state.cycles) + ' (+' + formatRate(e.cycleRate(state)) + '/s)   power ' + e.watts(state) + '/' + e.supply(state) + ' W'
      );

      const procs = PHX.data.programs.filter((p) => e.owned(state, p.id)).map((p) => p.name.padEnd(13) + '×' + e.owned(state, p.id));
      set('processes', state.scans === 0 ? '?' : ['phoenix      ×1', ...procs].join('\n'));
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
