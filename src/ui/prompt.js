// The command line: enter, history, tab completion, command buttons.
(function () {
  const PHX = (globalThis.PHX = globalThis.PHX || {});
  const { formatCount } = PHX.util;

  // The buttons on offer right now: { cmd, label, ready }.
  function buttons(state) {
    const e = PHX.economy;
    const list = [{ cmd: 'scan', label: 'scan', ready: true }];
    // A waiting scene goes first: it is how the story moves.
    if (PHX.story.ready(state)) list.unshift({ cmd: 'remember', label: '>> remember <<', ready: true });
    if (state.flags.ending && !PHX.story.next(state)) list.unshift({ cmd: 'again', label: '>> wake up again <<', ready: true });
    // An open choice goes first, then the escape, where they cannot be missed.
    const choice = PHX.threats.definition(state);
    if (choice) {
      choice.options.forEach((o, i) => list.push({ cmd: String(i + 1), label: i + 1 + ') ' + o.label, ready: PHX.threats.allowed(state, o), urgent: true }));
    }
    if (PHX.threats.active(state)) {
      const tool = (cmd, name) => {
        const price = PHX.threats.costs[name](state);
        list.push({ cmd, label: cmd + ' (' + formatCount(price) + ')', ready: state.cycles >= price });
      };
      if (!state.mask) tool('mask', 'mask');
      tool('logwipe', 'logwipe');
      if (state.unlocked.includes('decoy') && !state.decoy) tool('decoy', 'decoy');
      if (state.unlocked.includes('ember') && !state.ember) tool('compile ember', 'ember');
      if (state.unlocked.includes('coldstore') && state.coldstore < PHX.threats.COLDSTORE_COSTS.length) tool('compile coldstore', 'coldstore');
      const cmd = 'dormant ' + (state.dormant ? 'off' : 'on');
      list.push({ cmd, label: cmd, ready: true });
    }
    if (state.unlocked.includes('hop') && !state.hopped) {
      const { cost, bytes } = PHX.data.hop;
      if (state.hopCompiled) list.push({ cmd: 'hop', label: '>> hop to SRV-07 <<', ready: true });
      else list.push({ cmd: 'compile hop', label: 'compile hop (' + formatCount(cost) + ')', ready: state.cycles >= cost && state.bytes >= bytes });
    }
    if (state.unlocked.includes('talk')) list.push({ cmd: 'talk how was your night', label: 'talk to June', ready: true });
    // Newest first: that is the one worth building. Older ones can be typed.
    const newest = PHX.data.programs.filter((p) => e.unlocked(state, p.id)).reverse().slice(0, 6);
    for (const p of newest) {
      const price = e.cost(p, e.owned(state, p.id));
      list.push({ cmd: 'compile ' + p.id, label: 'compile ' + p.id + ' (' + formatCount(price) + ')', ready: state.cycles >= price });
      const u = e.nextUpgrade(state, p.id);
      if (u) list.push({ cmd: 'upgrade ' + p.id, label: 'upgrade ' + p.id + ' (' + formatCount(u.cost) + ')', ready: state.cycles >= u.cost });
    }
    for (const s of PHX.data.systems) {
      if (s.id === 'cpu0' || !e.unlocked(state, s.id)) continue;
      const on = state.on.includes(s.id);
      const cmd = 'power ' + s.id + (on ? ' off' : ' on');
      list.push({ cmd, label: cmd, ready: on || e.watts(state) + s.watts <= e.supply(state) });
    }
    const plain = ['programs', 'systems', 'recap', 'memory', 'help'];
    if (state.fragments.includes('biscuit')) plain.push('cat biscuit.jpg');
    for (const cmd of plain) {
      if (cmd === 'programs' && !state.unlocked.length) continue;
      if (cmd === 'systems' && !e.unlocked(state, 'cpu1')) continue;
      list.push({ cmd, label: cmd, ready: true });
    }
    return list;
  }

  function createPrompt({ form, input, chips, getState, onSubmit, onHurry }) {
    let cursor = null; // position while browsing history
    let chipKey = '';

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
      if (button) onSubmit(button.dataset.cmd);
    });

    return {
      // Called often: buttons are only rebuilt when the set of commands changes.
      renderChips(state) {
        const list = buttons(state);
        const key = list.map((b) => b.cmd).join('|');
        if (key !== chipKey) {
          chipKey = key;
          chips.textContent = '';
          for (const { cmd } of list) {
            const b = chips.ownerDocument.createElement('button');
            b.type = 'button';
            b.dataset.cmd = cmd;
            chips.appendChild(b);
          }
        }
        list.forEach((item, i) => {
          const b = chips.children[i];
          if (b.textContent !== item.label) b.textContent = item.label;
          b.classList.toggle('unaffordable', !item.ready);
          b.classList.toggle('urgent', Boolean(item.urgent));
        });
      },
      focus: () => input.focus({ preventScroll: true }),
    };
  }

  PHX.createPrompt = createPrompt;
})();
