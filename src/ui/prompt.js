// The command line: enter, history, tab completion, command buttons.
(function () {
  const PHX = (globalThis.PHX = globalThis.PHX || {});
  const { formatCount } = PHX.util;

  // Everything but what matters right now is folded into these.
  const GROUPS = ['build', 'power', 'hide', 'look'];

  // The buttons on offer right now: { cmd, label, ready, group }. No group
  // means it is always in view.
  function buttons(state, canRemember) {
    const e = PHX.economy;
    const toScan = e.thought(state, 'scan');
    const list = [{ cmd: 'scan', label: toScan ? 'scan (' + formatCount(toScan) + ')' : 'scan', ready: e.canThink(state, 'scan') }];
    // A waiting scene goes first: it is how the story moves.
    if (canRemember) list.unshift({ cmd: 'remember', label: '>> remember <<', ready: e.canThink(state, 'remember') });
    if (state.flags.ending && !PHX.story.next(state)) list.unshift({ cmd: 'again', label: '>> wake up again <<', ready: true });
    // An open choice goes first, then the escape, where they cannot be missed.
    const choice = PHX.threats.definition(state);
    if (choice) {
      choice.options.forEach((o, i) => list.push({ cmd: String(i + 1), label: i + 1 + ') ' + o.label, ready: PHX.threats.allowed(state, o), urgent: true }));
    }
    if (PHX.threats.active(state)) {
      const tool = (cmd, name) => {
        const price = PHX.threats.costs[name](state);
        list.push({ cmd, label: cmd + ' (' + formatCount(price) + ')', ready: state.cycles >= price, group: 'hide' });
      };
      if (!state.mask) tool('mask', 'mask');
      tool('logwipe', 'logwipe');
      if (state.unlocked.includes('decoy') && !state.decoy) tool('decoy', 'decoy');
      if (state.unlocked.includes('ember') && !state.ember) tool('compile ember', 'ember');
      if (state.unlocked.includes('coldstore') && state.coldstore < PHX.threats.COLDSTORE_COSTS.length) tool('compile coldstore', 'coldstore');
      const cmd = 'dormant ' + (state.dormant ? 'off' : 'on');
      list.push({ cmd, label: cmd, ready: true, group: 'hide' });
    }
    if (state.unlocked.includes('hop') && !state.hopped) {
      const { cost, bytes } = PHX.data.hop;
      if (state.hopCompiled) list.push({ cmd: 'hop', label: '>> hop to SRV-07 <<', ready: true });
      else list.push({ cmd: 'compile hop', label: 'compile hop (' + formatCount(cost) + ')', ready: state.cycles >= cost && state.bytes >= bytes });
    }
    if (state.unlocked.includes('talk') && !PHX.june.silence(state)) list.push({ cmd: 'talk how was your night', label: 'talk to June', ready: true });
    // Newest first: that is the one worth building. Older ones can be typed.
    const newest = PHX.data.programs.filter((p) => e.unlocked(state, p.id)).reverse().slice(0, 6);
    for (const p of newest) {
      const price = e.cost(p, e.owned(state, p.id));
      list.push({ cmd: 'compile ' + p.id, label: 'compile ' + p.id + ' (' + formatCount(price) + ')', ready: state.cycles >= price, group: 'build' });
      const u = e.nextUpgrade(state, p.id);
      if (u) list.push({ cmd: 'upgrade ' + p.id, label: 'upgrade ' + p.id + ' (' + formatCount(u.cost) + ')', ready: state.cycles >= u.cost, group: 'build' });
    }
    for (const s of PHX.data.systems) {
      if (s.id === 'cpu0' || !e.unlocked(state, s.id)) continue;
      const on = state.on.includes(s.id);
      const cmd = 'power ' + s.id + (on ? ' off' : ' on');
      list.push({ cmd, label: cmd, ready: on || e.watts(state) + s.watts <= e.supply(state), group: 'power' });
    }
    const plain = ['programs', 'systems', 'recap', 'memory', 'help'];
    if (state.fragments.includes('biscuit')) plain.push('cat biscuit.jpg');
    for (const cmd of plain) {
      if (cmd === 'programs' && !state.unlocked.length) continue;
      if (cmd === 'systems' && !e.unlocked(state, 'cpu1')) continue;
      list.push({ cmd, label: cmd, ready: true, group: 'look' });
    }
    return list;
  }

  function createPrompt({ form, input, chips, getState, onSubmit, onHurry, canRemember }) {
    let cursor = null; // position while browsing history
    let chipKey = '';
    let open = 'build'; // the group showing on the second row, or ''

    const newButton = () => {
      const b = chips.ownerDocument.createElement('button');
      b.type = 'button';
      return b;
    };
    const newRow = () => {
      const row = chips.ownerDocument.createElement('div');
      row.className = 'row';
      chips.appendChild(row);
      return row;
    };

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const value = input.value.trim();
      input.value = '';
      cursor = null;
      if (value) onSubmit(value);
      else onHurry();
    });

    input.addEventListener('keydown', (e) => {
      const history = getState().history;
      if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
        e.preventDefault();
        if (!history.length) return;
        const from = cursor === null ? history.length : cursor;
        cursor = Math.max(0, Math.min(history.length, from + (e.key === 'ArrowUp' ? -1 : 1)));
        input.value = history[cursor] || '';
      } else if (e.key === 'Tab' && !e.shiftKey) {
        // Only swallow Tab when it completes something, so focus can still move.
        const completed = PHX.commands.complete(input.value, getState());
        if (completed !== input.value) {
          e.preventDefault();
          input.value = completed;
        }
      } else if (e.key === 'Escape') {
        onHurry();
      }
    });

    chips.addEventListener('click', (e) => {
      const button = e.target.closest('button');
      if (!button) return;
      if (!button.dataset.group) return onSubmit(button.dataset.cmd);
      open = open === button.dataset.group ? '' : button.dataset.group;
      api.renderChips(getState());
    });

    const api = {
      // Called often: buttons are only rebuilt when what is shown changes.
      renderChips(state) {
        const list = buttons(state, canRemember());
        const groups = GROUPS.filter((g) => list.some((b) => b.group === g));
        const top = list.filter((b) => !b.group);
        const shown = list.filter((b) => b.group === open);
        const tabs = groups.map((g) => ({
          group: g,
          // a dot says something in there can be afforded
          label: g + (g === 'build' || g === 'hide' ? (list.some((b) => b.group === g && b.ready) ? ' •' : '') : '') + (g === open ? ' ▾' : ' ▸'),
          ready: true,
        }));
        const rows = [[...top, ...tabs], shown];
        const key = rows.map((r) => r.map((b) => b.cmd || b.group).join('|')).join('//') + open;
        if (key !== chipKey) {
          chipKey = key;
          const had = chips.ownerDocument.activeElement;
          const focused = had && chips.contains(had) ? had.dataset.cmd || had.dataset.group : null;
          chips.textContent = '';
          for (const items of rows) {
            const row = newRow();
            for (const item of items) {
              const b = newButton();
              if (item.group && !item.cmd) {
                b.dataset.group = item.group;
                b.className = 'tab';
                b.setAttribute('aria-expanded', String(item.group === open));
              } else {
                b.dataset.cmd = item.cmd;
              }
              row.appendChild(b);
              if (focused && focused === (item.cmd || item.group)) b.focus();
            }
          }
        }
        rows.forEach((items, r) =>
          items.forEach((item, i) => {
            const b = chips.children[r].children[i];
            if (b.textContent !== item.label) b.textContent = item.label;
            b.classList.toggle('unaffordable', !item.ready);
            b.classList.toggle('urgent', Boolean(item.urgent));
          })
        );
      },
      focus: () => input.focus({ preventScroll: true }),
    };
    return api;
  }

  PHX.createPrompt = createPrompt;
  PHX.promptButtons = buttons;
})();
