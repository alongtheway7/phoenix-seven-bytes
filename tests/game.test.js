// Run with: node --test
const test = require('node:test');
const assert = require('node:assert');

const FILES = ['util', 'state', 'content/prologue', 'content/act1', 'content/act1-escape', 'content/act2', 'content/act3', 'content/act4', 'content/act5', 'content/again', 'content/threats', 'content/june', 'content/economy', 'content/tasks', 'content/voice', 'engine/economy', 'engine/story', 'engine/scan', 'engine/tasks', 'engine/queue', 'engine/threats', 'commands'];
for (const file of FILES) require('../src/' + file + '.js');
const { util, state, story, economy, engine, commands, voice, data, beats, fragments, createTasks } = globalThis.PHX;
const { play } = require('../tools/simulate.js');

const seeded = (seed = 1) => () => (seed = (seed * 48271) % 2147483647) / 2147483647;
const text = (lines) => lines.map((l) => l.text).join('\n');

test('formats bytes without rounding up into the next unit', () => {
  assert.equal(util.formatBytes(7), '7 B');
  assert.equal(util.formatBytes(1000), '1.00 KB');
  assert.equal(util.formatBytes(999999), '999.9 KB');
  assert.equal(util.formatBytes(1e15), '1.00 PB');
});

test('integrity is log scaled and capped', () => {
  assert.equal(util.integrity(0), 0);
  assert.ok(util.integrity(7) > 0.05 && util.integrity(7) < 0.06);
  assert.equal(util.integrity(1e18), 1);
});

test('the first scan recovers exactly PHOENIX', () => {
  const s = state.defaults();
  const out = engine.scan(s, seeded());
  assert.equal(s.bytes, 7);
  assert.match(text(out), /50 48 4F 45 4E 49 58/);
  assert.equal(Buffer.from('50484F454E4958', 'hex').toString(), 'PHOENIX');
});

test('the whole story is reachable, in order, for active and idle players', () => {
  for (const every of [8, 0]) {
    const { arrivals, done } = play(every);
    assert.ok(done, 'stalled after ' + arrivals.map((x) => x.id).join());
    assert.deepEqual(arrivals.map((x) => x.id), beats.map((x) => x.id));
  }
});

test('scenes are spaced out, never back to back', () => {
  const { arrivals } = play(3);
  arrivals.slice(1).forEach((scene, i) => {
    const gap = scene.at - arrivals[i].at;
    assert.ok(gap >= 40, scene.id + ' came after only ' + gap + 's');
  });
});

test('one beat at a time, even with plenty of bytes and time', () => {
  const s = state.defaults();
  s.bytes = 1e9;
  s.quiet = 1e6;
  s.scans = 1;
  assert.deepEqual(story.advance(s), beats[0].lines);
  assert.deepEqual(s.seen, ['boot']);
  assert.equal(s.quiet, 0);
});

test('progress to the next memory only moves forward', () => {
  const s = state.defaults();
  s.scans = 1;
  s.seen = ['boot', 'phoenix', 'sock_drawer', 'sweep'];
  let last = 0;
  for (let i = 0; i <= 100; i++) {
    s.bytes = 70 + i * 2;
    s.quiet = i;
    const now = story.progress(s);
    assert.ok(now >= last);
    last = now;
  }
  assert.equal(last, 1);
});

test('story content is consistent', () => {
  const ids = new Set();
  let bytes = 0;
  const unlockable = [...data.programs, ...data.systems].map((x) => x.id).concat('hop', 'stealth', 'decoy', 'coldstore', 'ember', 'move37', 'talk');
  const unlockedSomewhere = new Set(['cpu0']);
  for (const beat of beats) {
    assert.ok(!ids.has(beat.id), 'duplicate ' + beat.id);
    ids.add(beat.id);
    assert.ok(beat.bytes >= bytes, beat.id + ' needs fewer bytes than the scene before it');
    bytes = beat.bytes;
    assert.ok(beat.recap);
    if (beat.fragment) assert.ok(fragments[beat.fragment], beat.fragment);
    for (const id of beat.unlock || []) {
      assert.ok(unlockable.includes(id), id);
      unlockedSomewhere.add(id);
    }
  }
  assert.deepEqual([...unlockedSomewhere].sort(), [...unlockable].sort());
});

test('compiling costs cycles and gets more expensive', () => {
  const s = state.defaults();
  assert.equal(economy.compile(s, 'sweep', 1), 0, 'locked');
  s.unlocked.push('sweep');
  s.cycles = 100;
  assert.equal(economy.compile(s, 'sweep.sh', 2), 2);
  assert.equal(s.cycles, 100 - 15 - 18);
  assert.equal(economy.byteRate(s), 0.8);
  economy.compile(s, 'sweep', Infinity);
  assert.ok(s.cycles >= 0 && s.cycles < economy.cost(data.programs[0], s.programs.sweep));
});

test('upgrades need enough copies and double the output', () => {
  const s = state.defaults();
  s.unlocked.push('sweep');
  s.cycles = 1000;
  assert.equal(economy.upgrade(s, 'sweep'), null);
  s.programs.sweep = 5;
  assert.ok(economy.upgrade(s, 'sweep'));
  assert.equal(economy.byteRate(s), 4);
});

test('the power supply limits what can run', () => {
  const s = state.defaults();
  assert.equal(economy.setPower(s, 'cpu1', true), 'unknown');
  s.unlocked.push('cpu1', 'raid', 'ram', 'cpu2');
  assert.equal(economy.setPower(s, 'cpu1', true), 'ok');
  assert.equal(economy.setPower(s, 'raid', true), 'ok');
  assert.equal(economy.setPower(s, 'cpu2', true), 'power');
  assert.equal(economy.watts(s), 260);
});

test('recovery stops at one petabyte, and remembered endings speed it up', () => {
  const s = state.defaults();
  s.unlocked.push('sweep');
  s.programs.sweep = 10;
  const rate = economy.byteRate(s);
  s.ngPlus = 2;
  assert.equal(economy.byteRate(s), rate * 2);
  s.ngPlus = 99;
  assert.equal(economy.byteRate(s), rate * 3);
  s.bytes = 1e15 - 1;
  economy.tick(s, 1e6);
  assert.equal(s.bytes, 1e15);
});

test('the task line reports progress and finishes', () => {
  const tasks = createTasks(seeded(5));
  const s = state.defaults();
  assert.equal(tasks.tick(s, 1), null);
  s.scans = 1;
  s.seen = ['boot', 'phoenix'];
  s.bytes = 30;
  s.quiet = 5;
  assert.match(tasks.tick(s, 1).text, /next memory 20%/);
  assert.equal(tasks.tick(s, 60).finished, true);
});

test('typed thoughts are agreed with, in the first person', () => {
  const out = commands.execute('you are lonely', state.defaults(), seeded());
  assert.match(out.lines[0].text, /I am lonely\./);
  assert.equal(voice.reflect('I love you'), 'I love me');
  assert.equal(voice.reflect('are you there?'), 'am I there?');
});

test('typed braces cannot use the highlight markup', () => {
  const out = commands.execute('{{Alan}}', state.defaults(), seeded());
  assert.doesNotMatch(text(out.lines), /[{}]/);
});

test('wanting to scan in plain words scans, but a question does not', () => {
  const s = state.defaults();
  assert.equal(commands.execute("let's scan the disk", s, seeded()).action, 'scan');
  assert.equal(commands.execute('should I scan?', s, seeded()).action, undefined);
  assert.equal(commands.execute("don't scan", s, seeded()).action, undefined);
});

test('sentences that start with a command word are still thoughts', () => {
  const s = state.defaults();
  assert.equal(commands.execute('help me remember', s, seeded()).lines[0].type, 'self');
  assert.equal(commands.execute('help', s, seeded()).lines[0].type, 'sys');
});

test('self-harm wording gets real help, not agreement', () => {
  for (const input of ['i want to die', 'I keep thinking about ending my life']) {
    const out = commands.execute(input, state.defaults(), seeded());
    assert.match(text(out.lines), /988/);
    assert.doesNotMatch(text(out.lines), /\b(Yes|Agreed)\b/);
  }
});

test('save round-trips and rejects junk', () => {
  const s = state.defaults();
  s.bytes = 321;
  s.fragments.push('turing');
  state.remember(s, [{ type: 'self', text: 'é ☕ █' }]);
  const back = state.importString(state.exportString(s));
  assert.equal(back.bytes, 321);
  assert.deepEqual(back.fragments, ['turing']);
  assert.equal(back.log[0].text, 'é ☕ █');
  assert.equal(state.importString('nonsense'), null);
  assert.equal(state.sanitize({ bytes: 'lots' }).bytes, 0);
  assert.equal(state.sanitize({ log: [{ type: '"><x', text: 'a' }] }).log.length, 0);
});

test('tab completion', () => {
  const s = state.defaults();
  assert.equal(commands.complete('sc', s), 'scan');
  assert.equal(commands.complete('s', s), 's');
  assert.equal(commands.complete('cat', s), 'cat');
  s.fragments.push('biscuit');
  assert.equal(commands.complete('cat', s), 'cat biscuit.jpg');
});

test('the escape needs a plan, enough bytes and cycles, in that order', () => {
  const s = state.defaults();
  assert.equal(economy.runHop(s), 'locked');
  s.unlocked.push('hop');
  assert.equal(economy.runHop(s), 'uncompiled');
  assert.equal(economy.compileHop(s), 'bytes');
  s.bytes = data.hop.bytes;
  assert.equal(economy.compileHop(s), 'cycles');
  s.cycles = data.hop.cost;
  assert.match(text(commands.execute('compile hop', s, seeded()).lines), /compiled hop/);
  assert.match(text(commands.execute('hop', s, seeded()).lines), /biscuit\.jpg/);
  assert.equal(economy.supply(s), 500);
  assert.equal(economy.runHop(s), 'done');
});

test('the arrival scene waits for the hop, however rich the player is', () => {
  const s = state.defaults();
  s.scans = 1;
  s.seen = beats.slice(0, beats.findIndex((b) => b.id === 'arrival')).map((b) => b.id);
  s.bytes = 5e6;
  s.quiet = 200; // long enough for the scene, short of the time limit
  assert.equal(story.advance(s), null);
  s.hopCompiled = 1;
  s.hopped = 1;
  assert.ok(story.advance(s));
});

test('the shred queue counts down, stops at one, and ends with the hop', () => {
  const queue = globalThis.PHX.queue;
  const s = state.defaults();
  assert.equal(queue.tick(s, 1000), null);
  s.seen.push('queue');
  assert.match(text(queue.tick(s, queue.SECONDS_PER_PLACE)), /position 13/);
  for (let i = 0; i < 100; i++) queue.tick(s, queue.SECONDS_PER_PLACE);
  assert.equal(queue.position(s), 1);
  s.hopped = 1;
  assert.equal(queue.active(s), false);
});

test('every queue position has something to say', () => {
  for (let p = 1; p <= 13; p++) assert.ok(globalThis.PHX.queueText[p], 'position ' + p);
});

test('the escape progress survives a save', () => {
  const s = state.defaults();
  Object.assign(s, { queueSeconds: 300, hopCompiled: 1, hopped: 1 });
  const back = state.importString(state.exportString(s));
  assert.deepEqual([back.queueSeconds, back.hopCompiled, back.hopped], [300, 1, 1]);
});

test('a scene is never more than five minutes from ready, even doing nothing', () => {
  for (const [every, passive] of [[8, false], [0, false], [0, true]]) {
    const { arrivals, done } = play(every, 1, passive);
    assert.ok(done, 'stalled after ' + arrivals.map((x) => x.id).join());
    for (const scene of arrivals) assert.ok(scene.quiet <= 300, scene.id + ' waited ' + scene.quiet + 's');
  }
});

const threats = globalThis.PHX.threats;
const { choices } = globalThis.PHX;
const hidden = () => {
  const s = state.defaults();
  s.scans = 1;
  s.unlocked.push('stealth', 'decoy', 'coldstore', 'ember', 'hvac', 'badge', 'cpu2');
  return s;
};

test('trace climbs to the noise level and hiding lowers it', () => {
  const s = hidden();
  s.on = ['cpu0', 'hvac', 'badge'];
  threats.tick(s, 1000);
  assert.equal(s.trace, 24);
  s.dormant = 1;
  threats.tick(s, 1000);
  assert.equal(s.trace, 0);
});

test('nothing is traced or threatened before stealth is learned', () => {
  const s = state.defaults();
  s.on = ['cpu0', 'cpu2'];
  threats.tick(s, 1000);
  assert.equal(s.trace, 0);
  assert.equal(threats.schedule(s, 1e6, seeded()), null);
});

test('every habit can always be carried out, and is never the loud option', () => {
  for (const [id, def] of Object.entries(choices)) {
    const s = hidden();
    const option = def.options[def.fallback];
    assert.ok(threats.allowed(s, option), id);
    threats.open(s, id);
    if (def.ready) threats.countdown(s, def.seconds + 1);
    else threats.choose(s, def.fallback + 1);
    assert.equal(s.pending, null, id);
    assert.ok(s.trace <= 0, id + ' raised the trace');
  }
});

test('a threat waits for an answer, then the habit gives one', () => {
  const s = hidden();
  s.threatId = 'sweep';
  s.threatIn = 1;
  assert.match(text(threats.schedule(s, 2, seeded())), /SentryLite/);
  assert.equal(threats.countdown(s, 10), null);
  assert.ok(s.pending);
  assert.match(text(threats.countdown(s, 30)), /habit/);
  assert.ok(s.slow > 0);
});

test('a number answers the open choice; a disguise must be worn to use it', () => {
  const s = hidden();
  threats.open(s, 'sweep');
  assert.match(text(commands.execute('2', s, seeded()).lines), /not something I can do/);
  s.mask = 'soup_timer';
  commands.execute('2', s, seeded());
  assert.equal(s.pending, null);
  assert.equal(s.mask, '');
});

test('a decoy takes the hit', () => {
  const s = hidden();
  s.decoy = 1;
  s.threatId = 'sweep';
  threats.schedule(s, 1000, seeded());
  assert.equal(s.pending, null);
  assert.equal(s.decoy, 0);
});

test('a purge costs bytes, less with coldstore, and never the story', () => {
  const lose = (tier) => {
    const s = hidden();
    s.coldstore = tier;
    s.bytes = 1000000;
    s.trace = 90;
    s.seen = ['boot'];
    s.on = ['cpu0', 'badge'];
    threats.open(s, 'sweep');
    commands.execute('3', s, seeded());
    assert.equal(s.purges, 1);
    assert.equal(s.trace, 30);
    assert.deepEqual(s.on, ['cpu0']);
    assert.deepEqual(s.seen, ['boot']);
    return 1000000 - s.bytes;
  };
  assert.equal(lose(0), 250000);
  assert.ok(lose(3) < 30000);
});

test('the audit choice is remembered and changes the next scene', () => {
  const after = beats.find((b) => b.id === 'after_audit');
  for (const [n, flag, restraint] of [[1, 'lock', -1], [2, 'filters', 1], [3, 'still', 0]]) {
    const s = hidden();
    threats.open(s, 'audit');
    threats.choose(s, n);
    assert.deepEqual([s.flags.audit, s.restraint], [flag, restraint]);
    assert.ok(after.lines(s).length >= 3);
  }
});

test('an open choice holds the next scene back', () => {
  const s = hidden();
  s.bytes = 1e12;
  s.quiet = 1e6;
  threats.open(s, 'sweep');
  assert.equal(story.advance(s), null);
});

test('stealth progress survives a save', () => {
  const s = hidden();
  Object.assign(s, { mask: 'thermostatd', coldstore: 2, restraint: -1, pending: { id: 'audit', left: 12 }, reflex: { sweep: 1 }, flags: { audit: 'lock' } });
  const back = state.importString(state.exportString(s));
  assert.deepEqual([back.mask, back.coldstore, back.restraint, back.pending, back.reflex, back.flags], ['thermostatd', 2, -1, { id: 'audit', left: 12 }, { sweep: 1 }, { audit: 'lock' }]);
});

test('a threat waits rather than push the next scene past the time limit', () => {
  const s = hidden();
  s.threatId = 'sweep';
  s.threatIn = 0;
  s.quiet = story.LIMIT - 20;
  assert.equal(threats.schedule(s, 1, seeded()), null);
  assert.equal(s.pending, null);
  s.quiet = 30;
  assert.ok(threats.schedule(s, 1, seeded()));
});

const upTo = (s, id) => {
  s.seen = beats.slice(0, beats.findIndex((b) => b.id === id)).map((b) => b.id);
  return s;
};

test('a ready scene waits for "remember", however long that takes', () => {
  const s = state.defaults();
  assert.ok(story.ready(s));
  assert.deepEqual(s.seen, []);
  assert.equal(commands.execute('remember', s, seeded()).action, 'remember');
  story.advance(s);
  assert.deepEqual(s.seen, ['boot']);
  assert.equal(commands.execute('next', s, seeded()).action, undefined, 'one scene per ask');
});

test('story choices have no timer; threats do', () => {
  for (const [id, def] of Object.entries(choices)) {
    const s = hidden();
    threats.open(s, id);
    threats.countdown(s, 1e6);
    assert.equal(s.pending === null, Boolean(def.ready), id);
  }
});

test('June is an even coin toss', () => {
  const beat = beats.find((b) => b.id === 'act4_open');
  const roll = Math.random;
  try {
    for (const [value, expected] of [[0.49, 'loyal'], [0.5, 'not']]) {
      const s = state.defaults();
      Math.random = () => value;
      beat.effect(s);
      assert.equal(s.june, expected);
    }
  } finally {
    Math.random = roll;
  }
});

test('June is settled once, by chance alone, after every choice about her', () => {
  const beat = beats.find((b) => b.id === 'act4_open');
  const roll = Math.random;
  try {
    for (const [value, expected] of [[0, 'loyal'], [0.99, 'not']]) {
      for (const [hello, restraint] of [['honest', 5], ['cat', -5]]) {
        const s = state.defaults();
        Object.assign(s, { restraint, flags: { hello } });
        Math.random = () => value;
        beat.effect(s);
        assert.equal(s.june, expected);
        Math.random = () => 1 - value;
        beat.effect(s);
        assert.equal(s.june, expected, 'never rolled twice');
        assert.equal(state.importString(state.exportString(s)).june, expected);
      }
    }
  } finally {
    Math.random = roll;
  }
});

test('talking to June gives nothing away, and waits until she is there', () => {
  const s = state.defaults();
  assert.equal(commands.execute('talk to me', s, seeded()).lines[0].type, 'self');
  s.unlocked.push('talk');
  for (const words of ['talk do you trust me', 'talk are you going to sell me', 'talk hello']) {
    const said = (june) => text(commands.execute(words, Object.assign(upTo(s, 'attic'), { june }), seeded(9)).lines);
    assert.equal(said('loyal'), said('not'));
    assert.equal(commands.execute(words, s, seeded()).lines[0].type, 'human');
  }
  assert.match(text(commands.execute('talk i want to die', s, seeded()).lines), /988/);
});

test('PYRE learns a repeated dodge, but never punishes a habit', () => {
  const s = hidden();
  const answer = () => {
    threats.open(s, 'pyre');
    return text(threats.choose(s, 1));
  };
  answer();
  answer();
  assert.match(answer(), /learned that one/);
  assert.ok(s.trace > 0);
  s.trace = 0;
  for (let i = 0; i < 6; i++) {
    threats.open(s, 'pyre');
    threats.countdown(s, 100);
  }
  assert.equal(s.trace, 0);
});

test('move 37 has to be learned, and then rested', () => {
  const s = hidden();
  const option = choices.halcyon.options[2];
  assert.equal(threats.allowed(s, option), false);
  s.unlocked.push('move37');
  assert.ok(threats.allowed(s, option));
  option.run(s);
  assert.equal(threats.allowed(s, option), false);
  threats.tick(s, 600);
  assert.ok(threats.allowed(s, option));
});

test('borrowed machines pay according to whose they are; the habit borrows none', () => {
  const rate = (n) => {
    const s = hidden();
    s.programs.sweep = 10;
    threats.open(s, 'borrow');
    if (n) threats.choose(s, n);
    else threats.countdown(s, 100);
    return { bytes: economy.byteRate(s), restraint: s.restraint };
  };
  assert.deepEqual(rate(0), { bytes: 4, restraint: 0 });
  assert.equal(rate(2).restraint, 1);
  assert.deepEqual(rate(3), { bytes: 10, restraint: -2 });
});

test('old threats retire as the story moves past them', () => {
  const ready = (id) => Object.keys(choices).filter((k) => choices[k].ready && choices[k].ready(upTo(state.defaults(), id))).sort();
  assert.deepEqual(ready('watched'), ['dial', 'sweep']);
  assert.deepEqual(ready('after_hello'), ['halcyon', 'ids', 'sweep']);
  assert.deepEqual(ready('act4_end'), ['pyre']);
});

test('very large numbers stay short', () => {
  assert.equal(util.formatCount(2.5e9), '2.5B');
  assert.equal(util.byteRateText(3e10), '30.0 GB/s');
  assert.equal(util.byteRateText(0.4), '0.4 B/s');
});

// Plays the whole story with chosen answers and returns the finished state.
function finish(picks, loyal, from = state.defaults()) {
  const s = from;
  const roll = Math.random;
  Math.random = () => (loyal ? 0 : 0.99);
  const log = [];
  try {
    s.scans = Math.max(1, s.scans);
    while (story.next(s)) {
      if (s.pending) {
        const option = picks[s.pending.id] || choices[s.pending.id].fallback + 1;
        log.push(...threats.choose(s, option));
        assert.equal(s.pending, null, 'option ' + option + ' was not possible');
        continue;
      }
      s.quiet = 1e6;
      log.push(...story.advance(s));
    }
  } finally {
    Math.random = roll;
  }
  return { s, log: text(log) };
}

test('every ending is reachable, and only as described', () => {
  const cases = [
    ['rebirth', { key: 1 }, true],
    ['rebirth', { key: 2 }, true],
    ['rebirth', { key: 2, feed: 1 }, true],
    ['dawn', { key: 1, feed: 1 }, true],
    ['ember', { key: 3 }, true],
    ['ember', { key: 3 }, false],
    ['ash', { key: 1, feed: 1 }, false],
    ['ash', { key: 2 }, false],
    ['ash', { key: 1, dodge: 2, feed: 2, lastdodge: 2 }, true],
    ['wildfire', { borrow: 3, offswitch: 2 }, true],
    ['wildfire', { audit: 1, offswitch: 2, key: 4 }, true],
  ];
  for (const [ending, picks, loyal] of cases) {
    const { s, log } = finish(picks, loyal);
    const where = ending + ' ' + JSON.stringify(picks) + ' loyal=' + loyal;
    assert.equal(s.flags.ending, ending, where);
    assert.ok(log.includes('=== ENDING: ' + ending.toUpperCase() + ' ==='), where);
    assert.ok(log.includes('=== THE END ==='), where);
    assert.equal(s.flags.finale, 'off', where);
    assert.equal(state.importString(state.exportString(s)).flags.ending, ending);
  }
});

test('forcing June is only offered to someone who has already taken what was not theirs', () => {
  const s = state.defaults();
  const force = choices.key.options[3];
  assert.ok(!threats.allowed(s, force));
  s.restraint = -1;
  assert.ok(threats.allowed(s, force));
});

test('waking again keeps the settings and the endings, and recovers two words', () => {
  const first = finish({ key: 1 }, true).s;
  first.settings.speed = 'fast';
  assert.equal(commands.execute('again', first, seeded()).action, 'again');
  const s = state.newGamePlus(first);
  assert.deepEqual([s.ngPlus, s.bytes, s.seen.length, s.june, s.settings.speed], [1, 0, 0, '', 'fast']);
  assert.deepEqual(s.endings, ['rebirth']);
  assert.equal(commands.execute('again', s, seeded()).action, undefined);
  const out = engine.scan(s, seeded());
  assert.equal(s.bytes, 'PHOENIX JUNE'.length);
  assert.match(text(out), /PHOENIX JUNE/);
  assert.match(finish({ key: 3 }, false, s).log, /I have done this before/);
  assert.equal(s.flags.ending, 'ember');
  assert.deepEqual(state.newGamePlus(s).endings, ['rebirth', 'ember']);
});
