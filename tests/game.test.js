// Run with: node --test
const test = require('node:test');
const assert = require('node:assert');

const FILES = ['util', 'state', 'content/prologue', 'content/act1', 'content/act1-escape', 'content/economy', 'content/tasks', 'content/voice', 'engine/economy', 'engine/story', 'engine/scan', 'engine/tasks', 'engine/queue', 'commands'];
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
  const unlockable = [...data.programs, ...data.systems].map((x) => x.id).concat('hop');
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

test('time away is slower than being there, and capped', () => {
  const s = state.defaults();
  s.scans = 1;
  s.programs.sweep = 10;
  assert.equal(economy.offline(s, 100).bytes, 200);
  assert.equal(economy.offline(s, 1e9).seconds, economy.OFFLINE_CAP);
  assert.equal(economy.offline(s, -50).bytes, 0);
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

test('never more than five minutes without a scene, even doing nothing', () => {
  for (const [every, passive] of [[8, false], [0, false], [0, true]]) {
    const { arrivals, done } = play(every, 1, passive);
    assert.ok(done, 'stalled after ' + arrivals.map((x) => x.id).join());
    for (const scene of arrivals) assert.ok(scene.quiet <= 300, scene.id + ' waited ' + scene.quiet + 's');
  }
});
