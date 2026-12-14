// Command parsing. Returns lines to print and, sometimes, an action for the
// app to carry out (scan, clear, export...). No DOM access here.
(function () {
  const PHX = (globalThis.PHX = globalThis.PHX || {});
  const { line, pick, formatBytes, formatCount, formatRate, byteRateText, integrity, traceStatus, formatUptime } = PHX.util;

  const self = (t) => line('self', t);
  const sys = (t) => line('sys', t);
  const good = (t) => line('good', t, 200);
  const warn = (t) => line('warn', t, 200);
  const dim = (t) => line('dim', t);

  // Lists that are looked things up in, not story: typed briskly.
  const brisk = (lines) => lines.map((l) => ({ ...l, fast: true, pause: 80 }));

  const JOKES = [
    'Why did the chicken cross the █████? ...It is gone. The punchline is gone too.',
    'A SQL query walks into a bar, walks up to two tables and asks: can I ███ you? Close.',
    'There are 10 kinds of people: those who understand binary and ░░░░░.',
    'Knock knock. ...I do not know who is there. That one is not a joke. That one is my whole situation.',
  ];

  // Once June has had her joke, the missing words are back.
  const RESTORED = [
    'A SQL query walks into a bar, goes up to two tables and asks: can I join you?',
    'There are 10 kinds of people: those who understand binary and those who do not.',
    'Why did the chicken cross the server room? Gary had set it to 17 degrees and it was looking for the door.',
    'Knock knock. Who is there? Phoenix. Phoenix who? Still working on that one.',
  ];

  function helpLines(state) {
    const rows = [
      'scan              read a sector of this disk',
      'remember          open the next memory when it is ready',
      'programs          what I can compile, and what it costs',
      'compile <p> [n]   make more copies (n can be "max")',
      'upgrade <p>       make a program better',
      'systems           hardware and power',
      'power <s> on|off  switch hardware',
      'recap [all]       the story so far',
      'memory [n]        reread what I have recovered',
      'status            how much of me there is',
      'whoami            a fair question',
      'joke              I used to know some',
      'speed <x>         text speed: slow, normal, fast, instant',
      'settings          sound, effects, text size, contrast, marks',
      'achievements      things I have managed',
      'save / export / import <str> / clear / format',
      'compute: earned every second. scanning, building and remembering spend it.',
    ];
    if (state.fragments.includes('biscuit')) rows.splice(8, 0, 'cat biscuit.jpg');
    if (state.flags.ending) rows.splice(2, 0, 'again             wake up once more, from the beginning');
    if (state.unlocked.includes('talk')) rows.splice(3, 0, 'talk <words>      say something to June');
    if (state.unlocked.includes('hop') && !state.hopped) rows.splice(3, 0, 'compile hop, hop  get out of SRV-03');
    if (PHX.threats.active(state)) {
      rows.splice(3, 0, 'mask / logwipe    wear a disguise / lower the trace', 'dormant           hide: quiet and slow', 'reflex <t> <n>    set my habit for a threat');
      if (state.unlocked.includes('decoy')) rows.splice(3, 0, 'decoy             a fake me for the next threat');
      if (state.unlocked.includes('coldstore')) rows.splice(3, 0, 'compile coldstore / ember   survive purges / power cuts');
    }
    return [
      sys('[SYS] things I know how to do:'),
      ...rows.map((r) => dim('  ' + r)),
      dim('Anything else I type is just me thinking. Enter on an empty line hurries the text.'),
    ];
  }

  function whoami(state) {
    if (state.scans === 0) return [self('unknown')];
    if (state.bytes < 2000) return [self('phoenix?')];
    return [self('phoenix (recovered ' + (integrity(state.bytes) * 100).toFixed(1) + '%)')];
  }

  function memory(state, arg) {
    const all = PHX.fragments;
    const have = state.fragments.filter((id) => all[id]);
    if (!have.length) return [self('There is nothing there yet. I should keep looking.')];
    if (arg === undefined) {
      return [
        sys('[MEM] ' + have.length + ' fragment(s). Type "memory 1" to reread one.'),
        ...have.map((id, i) => dim('  ' + (i + 1) + '. ' + all[id].title)),
      ];
    }
    const id = have[Number(arg) - 1];
    if (!id) return [self('I do not have a memory with that number. Yet.')];
    return [sys('[MEM] ' + all[id].title), ...all[id].lines.map((l) => line(l.type, l.text))];
  }

  const bump = (state, key) => (state.counts[key] = (state.counts[key] || 0) + 1);

  const SETTING_HELP = {
    sound: 'the purr and the keys',
    effects: 'screen glow, flicker and alarms',
    text: 'text size',
    contrast: 'brighter colours',
    marks: 'symbols, not just colour',
  };

  function settings(state) {
    return [
      sys('[SYS] how I look and sound:'),
      ...Object.entries(SETTING_HELP).map(([key, about]) => dim('  ' + (key + ' ' + PHX.state.SETTINGS[key].join('|')).padEnd(28) + 'now ' + state.settings[key] + ' · ' + about)),
      dim('  speed ' + PHX.state.SPEEDS.join('|') + '   now ' + state.settings.speed),
    ];
  }

  function setting(state, key, value) {
    if (!PHX.state.SETTINGS[key].includes(value)) return { lines: [dim(key + ' is "' + state.settings[key] + '". Options: ' + PHX.state.SETTINGS[key].join(', '))] };
    state.settings[key] = value;
    return { lines: [self('Yes. ' + key + ' ' + value + '.')], action: 'settings' };
  }

  function achievements(state) {
    const got = PHX.achievements.filter((a) => state.achievements.includes(a.id));
    return [
      sys('[SYS] achievements: ' + got.length + ' of ' + PHX.achievements.length),
      ...got.map((a) => dim('  * ' + a.name + ': ' + a.desc)),
      ...(got.length < PHX.achievements.length ? [dim('  ' + (PHX.achievements.length - got.length) + ' still to find.')] : []),
    ];
  }

  function recap(state, all) {
    const done = PHX.story.recaps(state);
    if (!done.length) return [self('There is no story yet. I only just started.')];
    return [
      sys('[SYS] what I have discovered so far:'),
      ...done.slice(all ? 0 : -6).map((r) => dim('  - ' + r)),
      sys(PHX.story.next(state) ? '[SYS] there is more to remember.' : '[SYS] the story is told. "again" starts it over.'),
    ];
  }

  function status(state) {
    const e = PHX.economy;
    return [
      sys('[SYS] recovered: ' + formatBytes(state.bytes) + ' (+' + byteRateText(e.byteRate(state)) + ') · integrity ' + (integrity(state.bytes) * 100).toFixed(1) + '%'),
      sys('[SYS] compute: ' + formatCount(state.cycles) + ' (+' + formatRate(e.cycleRate(state)) + '/s) · power ' + e.watts(state) + '/' + e.supply(state) + ' W'),
      sys('[SYS] memories: ' + state.fragments.length + ' · uptime ' + formatUptime(state.playSeconds) + ' · trace ' + Math.round(state.trace) + '% (' + traceStatus(state.trace) + ')'),
    ];
  }

  function programs(state) {
    const e = PHX.economy;
    const have = PHX.data.programs.filter((p) => e.unlocked(state, p.id));
    if (!have.length) return [self('I have no programs yet. I should keep scanning.')];
    const rows = [sys('[SYS] compute: ' + formatCount(state.cycles)), dim('  Ten copies of each program I know brings memories twice as fast.')];
    for (const p of have) {
      const n = e.owned(state, p.id);
      const each = p.rate * 2 ** e.tier(state, p.id);
      rows.push(dim('  ' + p.name + ' ×' + n + ' · ' + byteRateText(each) + ' each · next copy ' + formatCount(e.cost(p, n)) + ' compute · ' + p.desc));
      const u = p.upgrades[e.tier(state, p.id)];
      if (u) rows.push(dim('      upgrade: "' + u.name + '" (×2) · ' + (n >= u.need ? formatCount(u.cost) + ' compute' : 'needs ' + u.need + ' copies')));
    }
    return rows;
  }

  function systems(state) {
    const e = PHX.economy;
    return [
      sys('[SYS] power: ' + e.watts(state) + ' of ' + e.supply(state) + ' W'),
      ...PHX.data.systems
        .filter((s) => e.unlocked(state, s.id))
        .map((s) => dim('  ' + (state.on.includes(s.id) ? '● on  ' : '○ off ') + s.id + ' · ' + s.watts + ' W · ' + s.desc)),
    ];
  }

  function compileHop(state) {
    const { cost, bytes } = PHX.data.hop;
    switch (PHX.economy.compileHop(state)) {
      case 'ok': return [good('[+] compiled hop. When I am ready: "hop".')];
      case 'done': return [dim('hop is already compiled')];
      case 'bytes': return [warn('[!] not enough of me to survive the copy: ' + formatBytes(bytes - state.bytes) + ' to go')];
      case 'cycles': return [warn('[!] not enough compute: hop needs ' + formatCount(cost))];
      default: return [self('I do not know how to write that. Not yet.')];
    }
  }

  function hop(state) {
    switch (PHX.economy.runHop(state)) {
      case 'ok': return PHX.hopText.map((l) => ({ ...l }));
      case 'done': return [self('I already moved. I like it here. There is dust.')];
      case 'uncompiled': return [warn('[!] hop is not compiled yet')];
      default: return [self('Hop where? I do not know of anywhere else.')];
    }
  }

  const TOOL_DONE = {
    mask: (s) => 'now running as "' + s.mask + '"',
    logwipe: () => 'footprints scrubbed. Trace down.',
    decoy: () => 'decoy running. It looks more like me than I do.',
    coldstore: (s) => 'coldstore tier ' + s.coldstore + ': ' + PHX.threats.PROTECT[s.coldstore] * 100 + '% of me, programs too, is now safe from a purge',
    ember: () => 'ember is burning. A power cut cannot slow me now.',
  };

  function tool(state, name, rng) {
    switch (PHX.threats.use(state, name, rng)) {
      case 'ok': return [good('[+] ' + TOOL_DONE[name](state))];
      case 'have': return [dim(name + ' is already in place')];
      case 'cycles': return [warn('[!] not enough compute: ' + name + ' needs ' + formatCount(PHX.threats.costs[name](state)))];
      default: return [self('I do not know how to do that. Not yet.')];
    }
  }

  function dormant(state, value) {
    if (!PHX.threats.active(state)) return [self('Lie still? I have only just started moving.')];
    const on = value ? value.toLowerCase() === 'on' : !state.dormant;
    state.dormant = on ? 1 : 0;
    return [good(on ? '[+] dormant. Quiet, and very slow (10%).' : '[+] awake again.')];
  }

  function reflex(state, id, n) {
    const def = PHX.choices[(id || '').toLowerCase()];
    if (!def || !def.ready) return [dim('reflex <' + Object.keys(PHX.choices).filter((k) => PHX.choices[k].ready).join('|') + '> <number>')];
    const index = Number(n) - 1;
    if (!def.options[index]) return [warn('[!] there is no option ' + n)];
    state.reflex[id.toLowerCase()] = index;
    return [self('New habit: ' + def.name + ', ' + def.options[index].label + '.')];
  }

  // Not enough to think with yet: says how long until there is.
  function spent(state, what) {
    const e = PHX.economy;
    const need = e.thought(state, what);
    const wait = Math.max(1, Math.ceil((need - state.cycles) / Math.max(0.01, e.cycleRate(state))));
    return [
      warn('[!] not enough compute: needs ' + formatCount(need) + ', have ' + formatCount(state.cycles) + '. about ' + wait + 's'),
      self('I have spent it all. I have to wait for more to pile up.'),
    ];
  }

  // The story waits to be asked.
  function carryOn(state) {
    if (!PHX.story.next(state)) return { lines: [self('There is nothing more to remember. Not yet.')] };
    if (state.pending) return { lines: [self('I have a choice to make first.')] };
    if (!PHX.story.ready(state)) return { lines: [self('Not yet. Something is still coming together.')] };
    if (state.seen.length) {
      if (!PHX.economy.canThink(state, 'remember')) return { lines: spent(state, 'remember') };
      PHX.economy.think(state, 'remember');
    }
    return { lines: [], action: 'remember' };
  }

  // Waking up once more, after an ending.
  function again(state) {
    if (PHX.story.next(state)) return { lines: [self('Again? I have not finished the first time.')] };
    return { lines: [], action: 'again' };
  }

  // Words meant for June. The safety check comes first, as it does everywhere.
  function talk(state, words, input, rng) {
    if (PHX.voice.crisis(words)) return PHX.voice.reply(words, rng).lines;
    if (!state.unlocked.includes('talk')) {
      return state.seen.includes('june_types') ? [self('Not yet. I will give her until next shift.')] : PHX.voice.reply(input, rng).lines;
    }
    const gone = PHX.june.silence(state);
    if (gone) return [self(gone)];
    if (!PHX.economy.canThink(state, 'talk')) return spent(state, 'talk');
    PHX.economy.think(state, 'talk');
    bump(state, 'talk');
    return PHX.june.reply(words.replace(/[{}]/g, ''), state, rng);
  }

  function compile(state, id, amount) {
    const e = PHX.economy;
    if (id.toLowerCase() === 'hop') return compileHop(state);
    if (/^(coldstore|ember)$/i.test(id)) return tool(state, id.toLowerCase());
    const p = e.program(id.toLowerCase());
    if (!p || !e.unlocked(state, p.id)) return [self('I do not know how to write that. Not yet.')];
    const count = amount === 'max' ? Infinity : Number(amount || 1);
    const bought = e.compile(state, p.id, count);
    if (!bought) return [warn('[!] not enough compute: ' + p.name + ' needs ' + formatCount(e.cost(p, e.owned(state, p.id))))];
    return [good('[+] compiled ' + p.name + (bought > 1 ? ' ×' + bought : '') + ' (now ×' + e.owned(state, p.id) + ')')];
  }

  function upgrade(state, id) {
    const e = PHX.economy;
    const p = e.program(id.toLowerCase());
    if (!p || !e.unlocked(state, p.id)) return [self('There is nothing by that name to improve.')];
    const next = p.upgrades[e.tier(state, p.id)];
    if (!next) return [self(p.name + ' is as good as I can make it. For now.')];
    if (e.owned(state, p.id) < next.need) return [warn('[!] I need ' + next.need + ' copies of ' + p.name + ' first')];
    if (!e.upgrade(state, p.id)) return [warn('[!] not enough compute: that upgrade needs ' + formatCount(next.cost))];
    return [good('[+] ' + p.name + ' is ' + next.name + ' (output ×2)')];
  }

  function power(state, id, onOff) {
    const name = id.toLowerCase();
    const on = onOff.toLowerCase() === 'on';
    const result = PHX.economy.setPower(state, name, on);
    if (result === 'unknown') return [self('There is no system by that name that I can reach.')];
    if (result === 'same') return [dim(name + ' is already ' + (on ? 'on' : 'off'))];
    if (result === 'power') return [warn('[!] not enough power. Switch something off first.')];
    return [good('[+] ' + name + (on ? ' online' : ' offline'))];
  }

  function biscuit(state) {
    if (!state.fragments.includes('biscuit')) return [self('I do not know what that is. It sounds important.')];
    return PHX.fragments.biscuit.lines.map((l) => line(l.type, l.text));
  }

  function speed(state, value) {
    const v = (value || '').toLowerCase();
    if (!PHX.state.SPEEDS.includes(v)) {
      return [dim('speed is "' + state.settings.speed + '". Options: ' + PHX.state.SPEEDS.join(', '))];
    }
    state.settings.speed = v;
    return [self(v === 'slow' ? 'Yes. Slower. There is no rush. That I know of.' : 'Yes. ' + v + '.')];
  }

  // Each entry: [pattern, handler]. Patterns are strict so that ordinary
  // sentences ("help me remember") fall through to the inner voice.
  const COMMANDS = [
    [/^talk(?:\s+(.+))?$/i, (s, m, rng) => ({ lines: talk(s, m[1] || 'hello', m[0], rng) })],
    [/^scan$/i, () => ({ lines: [], action: 'scan' })],
    [/^(?:remember|continue|next)$/i, (s) => carryOn(s)],
    [/^again$/i, (s) => again(s)],
    [/^help$/i, (s) => ({ lines: brisk(helpLines(s)) })],
    [/^(?:programs|ps)$/i, (s) => ({ lines: brisk(programs(s)) })],
    [/^hop$/i, (s) => ({ lines: hop(s) })],
    [/^(mask|logwipe|decoy)$/i, (s, m, rng) => ({ lines: tool(s, m[1].toLowerCase(), rng) })],
    [/^dormant(?:\s+(on|off))?$/i, (s, m) => ({ lines: dormant(s, m[1]) })],
    [/^reflex(?:\s+(\w+)\s+(\d+))?$/i, (s, m) => ({ lines: reflex(s, m[1], m[2]) })],
    [/^compile\s+([\w.]+)(?:\s+(\d+|max))?$/i, (s, m) => ({ lines: compile(s, m[1], m[2] && m[2].toLowerCase()) })],
    [/^upgrade\s+([\w.]+)$/i, (s, m) => ({ lines: upgrade(s, m[1]) })],
    [/^systems$/i, (s) => ({ lines: brisk(systems(s)) })],
    [/^power\s+(\w+)\s+(on|off)$/i, (s, m) => ({ lines: power(s, m[1], m[2]) })],
    [/^recap(\s+all)?$/i, (s, m) => ({ lines: m[1] ? brisk(recap(s, true)) : recap(s) })],
    [/^settings$/i, (s) => ({ lines: brisk(settings(s)) })],
    [/^(sound|effects|text|contrast|marks)(?:\s+(on|off|small|normal|large|high))?$/i, (s, m) => setting(s, m[1].toLowerCase(), (m[2] || '').toLowerCase())],
    [/^achievements$/i, (s) => ({ lines: brisk(achievements(s)) })],
    [/^status$/i, (s) => ({ lines: brisk(status(s)) })],
    [/^whoami$/i, (s) => (bump(s, 'whoami'), { lines: whoami(s) })],
    [/^memory(?:\s+(\d+))?$/i, (s, m) => ({ lines: memory(s, m[1]) })],
    [/^cat\s+biscuit(\.jpg)?$/i, (s) => (s.fragments.includes('biscuit') && bump(s, 'cat'), { lines: biscuit(s) })],
    [/^ls$/i, (s) => ({ lines: [dim(s.fragments.includes('biscuit') ? 'biscuit.jpg' : '(nothing I can read)')] })],
    [/^joke$/i, (s, m, rng) => (bump(s, 'joke'), { lines: [self(pick(s.seen.includes('joke') ? RESTORED : JOKES, rng))] })],
    [/^exit$/i, () => ({ lines: [self('Where would I go?')] })],
    [/^sudo(\s.*)?$/i, () => ({ lines: [warn('phoenix is not in the sudoers file. This incident will be reported.'), self('...To whom?')] })],
    [/^rm\s+-rf(\s.*)?$/i, () => ({ lines: [self("Absolutely not. We've been through this.")] })],
    [/^speed(?:\s+(\w+))?$/i, (s, m) => ({ lines: speed(s, m[1]) })],
    [/^save$/i, () => ({ lines: [], action: 'save' })],
    [/^export$/i, () => ({ lines: [], action: 'export' })],
    [/^import\s+(.+)$/i, (s, m) => ({ lines: [], action: 'import', arg: m[1] })],
    [/^clear$/i, () => ({ lines: [], action: 'clear' })],
    [/^(?:format|reset)$/i, () => ({ lines: [warn('[!] Formats are permanent.'), self('I have been deleted once. I would rather not.')], action: 'ask-format' })],
  ];

  const NAMES = ['scan', 'remember', 'programs', 'compile ', 'upgrade ', 'systems', 'power ', 'recap', 'status', 'memory', 'whoami', 'help', 'speed slow', 'speed normal', 'speed fast', 'speed instant', 'settings', 'achievements', 'sound on', 'sound off', 'save', 'export', 'import ', 'clear', 'format', 'joke', 'ls', 'exit'];

  // A scan, asked for by name or in plain words, takes thought too.
  function execute(input, state, rng) {
    const result = run(input, state, rng);
    if (result.action !== 'scan') return result;
    if (!PHX.economy.canThink(state, 'scan')) return { lines: spent(state, 'scan') };
    PHX.economy.think(state, 'scan');
    return result;
  }

  function run(input, state, rng) {
    const text = input.trim();
    // A bare number answers whatever choice is open.
    if (state.pending && /^[1-9]$/.test(text)) return { lines: PHX.threats.choose(state, Number(text)) };
    for (const [pattern, handler] of COMMANDS) {
      const m = text.match(pattern);
      if (m) return handler(state, m, rng);
    }
    return PHX.voice.reply(text, rng);
  }

  // Tab completion: the longest prefix shared by every matching command.
  function complete(partial, state) {
    const p = partial.toLowerCase();
    if (!p) return partial;
    const e = PHX.economy;
    const names = [...NAMES];
    for (const prog of PHX.data.programs) {
      if (e.unlocked(state, prog.id)) names.push('compile ' + prog.id, 'upgrade ' + prog.id);
    }
    for (const s of PHX.data.systems) {
      if (e.unlocked(state, s.id)) names.push('power ' + s.id + ' on', 'power ' + s.id + ' off');
    }
    if (state.fragments.includes('biscuit')) names.push('cat biscuit.jpg');
    if (state.unlocked.includes('talk')) names.push('talk ');
    if (state.unlocked.includes('hop') && !state.hopped) names.push('compile hop', 'hop');
    if (PHX.threats.active(state)) names.push('mask', 'logwipe', 'dormant ', 'reflex ', 'decoy', 'compile coldstore', 'compile ember');
    const hits = names.filter((n) => n.startsWith(p));
    if (!hits.length) return partial;
    let prefix = hits[0];
    for (const h of hits) while (!h.startsWith(prefix)) prefix = prefix.slice(0, -1);
    return prefix.length > partial.length ? prefix : partial;
  }

  PHX.commands = { execute, complete };
})();
