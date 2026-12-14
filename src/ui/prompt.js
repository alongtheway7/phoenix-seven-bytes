// The command line: enter, history, tab completion, command buttons.
(function () {
  const PHX = (globalThis.PHX = globalThis.PHX || {});
  const { formatCount } = PHX.util;

  // The buttons on offer right now: { cmd, label, ready }.
  function buttons(state) {
    const e = PHX.economy;
    const list = [{ cmd: 'scan', label: 'scan', ready: true }];
    // The escape goes first, where it cannot be missed.
    if (state.unlocked.includes('hop') && !state.hopped) {
      const { cost, bytes } = PHX.data.hop;
      if (state.hopCompiled) list.push({ cmd: 'hop', label: '>> hop to SRV-07 <<', ready: true });
      else list.push({ cmd: 'compile hop', label: 'compile hop (' + formatCount(cost) + ')', ready: state.cycles >= cost && state.bytes >= bytes });
    }
    for (const p of PHX.data.programs) {
      if (!e.unlocked(state, p.id)) continue;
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
        });
      },
      focus: () => input.focus({ preventScroll: true }),
    };
  }

  PHX.createPrompt = createPrompt;
})();
