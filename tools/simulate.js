// A bot plays the game and reports when each story scene arrives.
// Usage: node tools/simulate.js
const path = require('node:path');

const FILES = ['util', 'state', 'content/prologue', 'content/act1', 'content/act1-escape', 'content/act2', 'content/act3', 'content/act4', 'content/act5', 'content/again', 'content/achievements', 'content/threats', 'content/economy', 'content/tasks', 'content/thoughts', 'engine/economy', 'engine/story', 'engine/scan', 'engine/queue', 'engine/threats'];
for (const file of FILES) require(path.join(__dirname, '..', 'src', file + '.js'));
const { state, story, economy, engine, queue, threats, data } = globalThis.PHX;

const CPS = 22; // the default "slow" speed

// Roughly how long the typewriter takes to show these lines.
function typingSeconds(lines) {
  return lines.reduce((total, l) => {
    const stops = (l.text.match(/[.?!…]/g) || []).length;
    const commas = (l.text.match(/[,;:]/g) || []).length;
    return total + (l.text.length + stops * 8 + commas * 3) / CPS + (l.pause || 800) / 1000;
  }, 0);
}

// Spend cycles on whatever gives the most bytes per second per cycle.
function shop(s) {
  // Close to the escape, stop shopping and save up for it.
  if (s.unlocked.includes('hop') && !s.hopCompiled && s.bytes > data.hop.bytes * 0.85) return;
  for (;;) {
    let best = null;
    for (const p of data.programs) {
      if (!economy.unlocked(s, p.id)) continue;
      const each = p.rate * 2 ** economy.tier(s, p.id);
      const options = [{ value: each / economy.cost(p, economy.owned(s, p.id)), price: economy.cost(p, economy.owned(s, p.id)), buy: () => economy.compile(s, p.id, 1) }];
      const u = economy.nextUpgrade(s, p.id);
      if (u) options.push({ value: (economy.owned(s, p.id) * each) / u.cost, price: u.cost, buy: () => economy.upgrade(s, p.id) });
      for (const o of options) if (!best || o.value > best.value) best = o;
    }
    if (!best || s.cycles < best.price) return;
    best.buy();
  }
}

// Power up the most useful hardware that fits.
function wire(s) {
  s.on = ['cpu0'];
  for (const id of ['cpu2', 'raid', 'cpu1', 'ram', 'nest', 'attic', 'uplink', 'glcorp', 'dvr', 'hvac', 'printer', 'badge']) economy.setPower(s, id, true);
}

// scanEvery: seconds between hand scans while the screen is quiet (0 = only
// until the first program exists).
// passive: never touches anything at all.
function play(scanEvery, seed = 1, passive = false) {
  const rng = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  const s = state.defaults();
  const arrivals = [];
  let typing = 0;
  let sinceScan = 0;
  let hopAt = null;
  for (let t = 0; t < 24 * 3600 && story.next(s); t++) {
    economy.tick(s, 1);
    threats.tick(s, 1);
    if (!passive) {
      wire(s);
      shop(s);
    }
    queue.tick(s, 1);
    if (!passive && economy.compileHop(s) === 'ok') {
      hopAt = { at: t, position: queue.position(s) };
      economy.runHop(s);
    }
    if (typing > 0) {
      typing -= 1;
      continue;
    }
    // Threats: a player who answers picks the decoy or habit; others let it run.
    // Story choices have no timer, so the bot answers them as the fallback would.
    const asked = s.pending && !threats.timed(s) && threats.definition(s);
    const danger = asked ? threats.choose(s, asked.fallback + 1) : threats.countdown(s, 1) || (!story.ready(s) && s.quiet > 20 && threats.schedule(s, 1, rng));
    if (danger) typing = typingSeconds(danger);
    if (!passive && s.trace > 45) threats.use(s, 'logwipe', rng);
    if (!passive) for (const t of ['ember', 'coldstore']) threats.use(s, t, rng);
    s.quiet += 1;
    sinceScan += 1;
    story.work(s, 1);
    const needHands = s.scans === 0 || !economy.owned(s, 'sweep');
    if ((!passive && needHands && sinceScan >= 4) || (scanEvery && sinceScan >= scanEvery)) {
      engine.scan(s, rng);
      sinceScan = 0;
    }
    const beat = story.next(s);
    const quiet = s.quiet;
    // The bot presses "continue" the moment a scene is ready.
    const lines = story.advance(s, rng);
    if (lines) {
      typing = typingSeconds(lines);
      arrivals.push({ id: beat.id, at: t, quiet, bytes: Math.floor(s.bytes) });
    }
  }
  return { arrivals, hopAt, purges: s.purges, done: !story.next(s) };
}

if (require.main === module) {
  const clock = (t) => Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0');
  for (const [label, every, passive] of [['active player', 8], ['idle player', 0], ['player who only presses continue', 0, true]]) {
    const { arrivals, hopAt, purges, done } = play(every, 1, passive);
    console.log('\n' + label + (done ? '' : '  (DID NOT FINISH)'));
    let last = 0;
    for (const a of arrivals) {
      console.log('  ' + clock(a.at).padStart(7) + '  +' + clock(a.at - last).padEnd(6) + a.id.padEnd(14) + a.bytes + ' B');
      last = a.at;
    }
    if (hopAt) console.log('  hop at ' + clock(hopAt.at) + ' with SRV-03 at queue position ' + hopAt.position);
    console.log('  purges: ' + purges);
  }
}

module.exports = { play };
