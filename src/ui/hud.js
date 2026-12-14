// The always-visible header and the side panel.
(function () {
  const PHX = (globalThis.PHX = globalThis.PHX || {});
  const { formatBytes, formatCount, formatRate, integrity, formatUptime, traceStatus } = PHX.util;

  const ACTS = [
    { name: 'PROLOGUE: COLD BOOT', goal: 2000 },
    { name: 'ACT I: RESIDUE', goal: 1e6 },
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
      set('next', more ? Math.floor(progress * 100) + '%' : 'no more yet');
      fill('nextBar', progress);
      // Say what the next scene is waiting on, when it is waiting on bytes.
      const short = more ? more.bytes - state.bytes : 0;
      let note = short > 0 ? formatBytes(Math.ceil(short)) + ' to go' : 'memory';
      if (more && more.id === 'arrival' && short <= 0 && !state.hopped) note = state.hopCompiled ? 'type hop' : 'compile hop';
      set('nextNote', note);

      set('trace', Math.round(state.trace) + '% ' + traceStatus(state.trace));
      fill('traceBar', state.trace / 100);

      set(
        'resources',
        (PHX.queue.active(state) ? 'SHRED QUEUE #' + PHX.queue.position(state) + '   ' : '') +
        'rate +' + formatRate(rate) + ' B/s   cycles ' + formatCount(state.cycles) + ' (+' + formatRate(e.cycleRate(state)) + '/s)   power ' + e.watts(state) + '/' + e.supply(state) + ' W'
      );

      const procs = PHX.data.programs.filter((p) => e.owned(state, p.id)).map((p) => p.name.padEnd(13) + '×' + e.owned(state, p.id));
      set('processes', state.scans === 0 ? '?' : ['phoenix      ×1', ...procs].join('\n'));
      const hosted = state.seen.includes('sock_drawer');
      const hardware = PHX.data.systems.filter((s) => e.unlocked(state, s.id)).map((s) => (state.on.includes(s.id) ? '● ' : '○ ') + s.id.padEnd(5) + s.watts + ' W');
      const host = state.hopped ? 'SRV-07' : 'SRV-03';
      set('systems', hosted ? [host, ...hardware].join('\n') : '● something');
      set('memories', String(state.fragments.length));
      set('machine', hosted ? 'greyline-' + host.toLowerCase().replace('-', '') : 'unknown');
      set('threats', PHX.queue.active(state) ? 'SHRED QUEUE #' + PHX.queue.position(state) : 'none that I can see');
    };
  }

  PHX.createHud = createHud;
})();
