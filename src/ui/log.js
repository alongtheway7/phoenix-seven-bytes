// The console log, its slow typewriter, and the live task line.
(function () {
  const PHX = (globalThis.PHX = globalThis.PHX || {});

  const CPS = { slow: 22, normal: 40, fast: 90, instant: Infinity };
  const LINE_PAUSE = 800;
  const DOM_LIMIT = 500;

  // `onType` hears each character as it lands, `onLine` each line as it starts.
  function createLog(el, liveEl, getSpeed, onStateChange, onType = () => {}, onLine = () => {}) {
    const queue = [];
    let current = null;
    let timer = null;
    let busy = false;
    let statusRow = null;

    const nearBottom = () => el.scrollHeight - el.scrollTop - el.clientHeight < 60;
    const toBottom = () => {
      el.scrollTop = el.scrollHeight;
    };

    function setBusy(v) {
      if (busy === v) return;
      busy = v;
      onStateChange();
    }

    // "{{Name}}" becomes a highlighted span. Text is only ever set as text.
    function segments(line) {
      if (line.type === 'input') return [{ text: line.text, name: false }];
      return line.text
        .split(/\{\{(.+?)\}\}/)
        .map((text, i) => ({ text, name: i % 2 === 1 }))
        .filter((s) => s.text);
    }

    function appendRow(className) {
      const row = document.createElement('div');
      row.className = 'line ' + className;
      el.appendChild(row);
      while (el.childElementCount > DOM_LIMIT) el.firstElementChild.remove();
      return row;
    }

    function createRow(line) {
      const stick = nearBottom();
      const row = appendRow(line.type);
      const parts = segments(line).map((s) => {
        const span = document.createElement('span');
        if (s.name) span.className = 'name';
        row.appendChild(span);
        return { span, text: s.text };
      });
      if (stick) toBottom();
      const full = parts.map((p) => p.text).join('');
      return { row, parts, full };
    }

    function reveal(item, count) {
      let left = count;
      for (const p of item.parts) {
        const n = Math.max(0, Math.min(p.text.length, left));
        p.span.textContent = p.text.slice(0, n);
        left -= n;
      }
    }

    function finishRow(item, line) {
      reveal(item, item.full.length);
      item.row.classList.remove('typing');
      if (liveEl && line.type !== 'input') liveEl.textContent = item.full;
    }

    function next() {
      clearTimeout(timer);
      const line = queue.shift();
      if (!line) {
        current = null;
        setBusy(false);
        return;
      }
      const item = createRow(line);
      current = { item, line };
      onLine(line);
      const cps = line.type === 'input' ? Infinity : CPS[getSpeed()] * (line.fast ? 4 : 1);
      if (cps === Infinity) {
        const stick = nearBottom();
        finishRow(item, line);
        if (stick) toBottom();
        timer = setTimeout(next, 0);
        return;
      }
      setBusy(true);
      item.row.classList.add('typing');
      let shown = 0;
      const step = () => {
        const stick = nearBottom();
        shown++;
        reveal(item, shown);
        if (!line.fast && item.full[shown - 1] !== ' ') onType();
        if (stick) toBottom();
        if (shown >= item.full.length) {
          finishRow(item, line);
          // Faster text speeds shorten the pauses too.
          timer = setTimeout(next, (line.pause || LINE_PAUSE) * Math.min(1, CPS.slow / cps + 0.3));
          return;
        }
        const ch = item.full[shown - 1];
        const hold = /[.?!…]/.test(ch) ? 9 : /[,;:]/.test(ch) ? 4 : 1;
        timer = setTimeout(step, (1000 / cps) * hold);
      };
      step();
    }

    return {
      print(lines) {
        queue.push(...lines);
        if (!current) next();
      },
      // The task line rewrites itself in place while it is the last row.
      status(text, finished) {
        if (current) return;
        const stick = nearBottom();
        if (!statusRow || el.lastElementChild !== statusRow) statusRow = appendRow('task');
        statusRow.textContent = text;
        if (finished) statusRow = null;
        if (stick) toBottom();
      },
      // Finish everything that is queued, immediately.
      hurry() {
        clearTimeout(timer);
        if (current) finishRow(current.item, current.line);
        for (const line of queue.splice(0)) finishRow(createRow(line), line);
        current = null;
        setBusy(false);
        toBottom();
      },
      // Show saved lines without typing them.
      restore(lines) {
        for (const line of lines) finishRow(createRow(line), line);
        toBottom();
      },
      clear() {
        clearTimeout(timer);
        queue.length = 0;
        current = null;
        statusRow = null;
        setBusy(false);
        el.textContent = '';
      },
      isBusy: () => current !== null,
    };
  }

  PHX.createLog = createLog;
})();
