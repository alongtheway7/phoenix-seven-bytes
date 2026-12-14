// The two screens that take the whole window: powering on, and the format.
(function () {
  const PHX = (globalThis.PHX = globalThis.PHX || {});

  const COLUMNS = 40;
  const ROWS = 8;
  const SECTORS = 0x3a38602e; // a 500 GB drive
  const clock = (s) => String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(Math.floor(s % 60)).padStart(2, '0');
  const bar = (fraction) => {
    const full = Math.floor(fraction * 30);
    return '[' + '█'.repeat(full) + '░'.repeat(30 - full) + '] ' + (fraction * 100).toFixed(1).padStart(5) + '%';
  };

  function createScreens(doc) {
    const $ = (id) => doc.getElementById(id);
    let script = null;
    let printed = 0;

    // Black, then the tube comes on, then only a cursor.
    function boot() {
      $('wipe').hidden = true;
      $('boot').hidden = false;
      doc.body.classList.remove('waking', 'formatting');
      doc.body.classList.add('booting');
    }

    function wake() {
      $('boot').hidden = true;
      doc.body.classList.remove('booting');
      doc.body.classList.add('waking');
      setTimeout(() => doc.body.classList.remove('waking'), 3500);
    }

    function startFormat(titles, name) {
      script = PHX.format.log(titles, name);
      printed = 0;
      $('wipeLog').textContent = '';
      $('wipe').hidden = false;
      doc.body.classList.add('formatting');
    }

    // Draws the wipe as it stands, `done` seconds into `total`.
    function format(done, total) {
      const at = Math.min(1, done / total);
      const i = PHX.format.PASSES.findIndex((p) => at < p.until);
      const pass = PHX.format.PASSES[i < 0 ? PHX.format.PASSES.length - 1 : i];
      const from = i > 0 ? PHX.format.PASSES[i - 1].until : 0;
      const within = i < 0 ? 1 : (at - from) / (pass.until - from);

      const cells = COLUMNS * ROWS;
      const head = Math.floor(within * cells);
      const before = i > 0 ? PHX.format.PASSES[i - 1].mark : '█';
      let map = '';
      for (let c = 0; c < cells; c++) {
        map += c < head ? pass.mark : c === head ? '▓' : before;
        if (c % COLUMNS === COLUMNS - 1) map += '\n';
      }
      $('wipeMap').textContent = map;

      const speed = at < 1 ? 168 + Math.round(Math.random() * 29) : 0;
      $('wipeStatus').textContent = [
        pass.name,
        bar(within),
        'total',
        bar(at),
        'sector 0x' + Math.floor(within * SECTORS).toString(16).toUpperCase().padStart(8, '0') + '   ' + speed + ' MB/s',
        'elapsed ' + clock(done) + '   remaining ' + clock(Math.max(0, total - done)),
      ].join('\n');

      while (printed < script.length && script[printed].at <= at) {
        const line = script[printed++];
        const row = doc.createElement('div');
        row.className = 'line ' + line.type;
        row.textContent = line.text;
        $('wipeLog').appendChild(row);
        $('wipeLog').scrollTop = $('wipeLog').scrollHeight;
      }
    }

    // Asks before anything is destroyed. `onYes` runs only for the red button.
    function confirmFormat(onYes) {
      const dialog = $('confirm');
      if (dialog.open) return;
      dialog.returnValue = '';
      dialog.onclose = () => dialog.returnValue === 'format' && onYes();
      dialog.showModal();
    }

    return { boot, wake, startFormat, format, confirmFormat };
  }

  PHX.createScreens = createScreens;
})();
