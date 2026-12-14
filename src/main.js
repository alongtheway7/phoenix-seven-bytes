// Boot, the game loop and wiring.
(function () {
  const PHX = globalThis.PHX;
  const { line, formatBytes, formatCount, formatUptime, pick } = PHX.util;
  const rng = Math.random;
  const $ = (id) => document.getElementById(id);

  const TICK_MS = 250;
  // Nothing runs while the page is hidden or the computer is asleep. A gap longer
  // than this is such a pause, and is not paid for.
  const PAUSE_SECONDS = 5;
  // After a pause this long, Phoenix mentions having been asleep.
  const AWAY_SECONDS = 300;
  // With no key, click or mouse movement for this long, nothing new happens.
  const ABSENT_SECONDS = 300;
  const READY_TEXT = '[memory ready] type "remember" when I want to see it';

  let storage = null;
  try {
    storage = window.localStorage;
  } catch (e) {
    /* private mode or blocked storage: play without saving */
  }

  const saved = storage && PHX.state.load(storage);
  let state = saved || PHX.state.defaults();
  let scanTimer = null;
  let storyTyping = false; // a story scene is on its way to the screen
  let leaving = false; // set while resetting so the old save is not rewritten
  let lastTick = Date.now();
  let lastSeen = Date.now(); // the last sign of the player

  function persist() {
    if (leaving || !storage) return false;
    // Stamp the time up to which the economy has been paid out.
    state.savedAt = lastTick;
    return PHX.state.save(state, storage);
  }

  const hud = PHX.createHud(document);
  const tasks = PHX.createTasks(rng);
  const log = PHX.createLog($('log'), $('live'), () => state.settings.speed, updateBusy);
  const prompt = PHX.createPrompt({
    form: $('promptForm'),
    input: $('input'),
    chips: $('chips'),
    getState: () => state,
    onSubmit: submit,
    onHurry: () => log.hurry(),
  });

  function refresh() {
    hud(state);
    prompt.renderChips(state);
    updateBusy();
  }

  function updateBusy() {
    const busy = scanTimer !== null || log.isBusy();
    document.body.classList.toggle('busy', busy);
    let hint = scanTimer !== null ? 'reading sector…' : busy ? 'thinking… (Enter on an empty line to hurry)' : '';
    // Phones have no side panel, so an open choice is announced here too.
    if (state.pending && !busy) hint = 'choose a number' + (PHX.threats.timed(state) ? ': ' + Math.ceil(state.pending.left) + 's' : '');
    else if (!busy && PHX.story.ready(state)) hint = 'a memory is ready: remember';
    $('hint').textContent = hint;
  }

  function say(lines) {
    if (!lines.length) return;
    PHX.state.remember(state, lines);
    log.print(lines);
  }

  function dream(seconds) {
    if (!state.scans) return;
    say([
      line('sys', '[DREAM] I was asleep for ' + formatUptime(seconds) + '. Nothing moved while I was gone.'),
      line('self', pick(PHX.flavor.dreams.filter((d) => !d.after || state.seen.includes(d.after)), rng).text),
    ]);
  }

  function step() {
    if (document.hidden) return;
    const now = Date.now();
    const seconds = Math.max(0, (now - lastTick) / 1000);
    lastTick = now;

    if (seconds > PAUSE_SECONDS) {
      if (seconds > AWAY_SECONDS) dream(seconds);
    } else {
      PHX.economy.tick(state, seconds);
      PHX.threats.tick(state, seconds);
      state.playSeconds += seconds;
      if (!log.isBusy()) storyTyping = false;
      // Quiet time counts while no scene is playing. Scanning and shopping
      // do not stop the clock, or a busy player would get less story.
      if (!storyTyping) {
        state.quiet += seconds;
        // Nothing new starts while a scene waits, or with nobody there.
        const ready = PHX.story.ready(state);
        const present = now - lastSeen < ABSENT_SECONDS * 1000;
        const queued = !ready && present && PHX.queue.tick(state, seconds);
        if (queued) say(queued);
        // The opening is the one scene nobody has to ask for.
        if (ready && !state.seen.length) playScene();
        else if (scanTimer === null && !log.isBusy()) {
          // Countdowns only run once everything has been typed out.
          let danger = PHX.threats.countdown(state, seconds);
          if (!danger && !ready && present && state.quiet > 20) danger = PHX.threats.schedule(state, seconds, rng);
          if (danger) say(danger);
          else if (ready) log.status(READY_TEXT, false);
          else if (!state.pending) {
            const task = tasks.tick(state, seconds);
            if (task) log.status(task.text, task.finished);
          }
        }
      }
    }
    refresh();
  }

  // Start over after an ending, keeping what a new game keeps.
  function wakeAgain() {
    cancelScan();
    tasks.reset();
    storyTyping = false;
    state = PHX.state.newGamePlus(state);
    log.clear();
  }

  // The player has asked for the next scene.
  function playScene() {
    const beat = PHX.story.advance(state);
    if (!beat) return;
    storyTyping = true;
    tasks.reset();
    say(beat);
  }

  function startScan() {
    if (scanTimer !== null) return;
    scanTimer = setTimeout(() => {
      scanTimer = null;
      say(PHX.engine.scan(state, rng));
      updateBusy();
      refresh();
      persist();
    }, state.settings.speed === 'instant' ? 250 : 1200);
    updateBusy();
  }

  function cancelScan() {
    clearTimeout(scanTimer);
    scanTimer = null;
    updateBusy();
  }

  function exportSave() {
    const code = PHX.state.exportString(state);
    const note = (text) => say([line('sys', text)]);
    say([{ type: 'dim', text: code, transient: true }]);
    if (!navigator.clipboard) return note('[SYS] select the line above and copy it');
    navigator.clipboard.writeText(code).then(
      () => note('[SYS] copied to clipboard'),
      () => note('[SYS] select the line above and copy it')
    );
  }

  function importSave(text) {
    const next = PHX.state.importString(text);
    if (!next) return say([line('warn', '[!] that string is not a save of me')]);
    cancelScan();
    tasks.reset();
    storyTyping = false;
    state = next;
    log.clear();
    log.restore(state.log);
    say([line('good', '[+] restored')]);
  }

  function submit(text) {
    // Never let a second scan skip text: it simply waits its turn.
    if (/^scan$/i.test(text) && (scanTimer !== null || log.isBusy())) return;

    say([line('input', text)]);
    PHX.state.addHistory(state, text);
    const result = PHX.commands.execute(text, state, rng);
    say(result.lines);

    switch (result.action) {
      case 'remember':
        playScene();
        break;
      case 'again':
        wakeAgain();
        break;
      case 'scan':
        startScan();
        break;
      case 'save':
        say([persist() ? line('good', '[+] saved') : line('warn', '[!] this browser will not let me save')]);
        break;
      case 'export':
        exportSave();
        break;
      case 'import':
        importSave(result.arg);
        break;
      case 'clear':
        state.log = [];
        log.clear();
        break;
      case 'reset':
        leaving = true;
        cancelScan();
        if (storage) PHX.state.wipe(storage);
        window.location.reload();
        return;
    }
    refresh();
    persist();
  }

  // Clicking the log only returns to the prompt. It never skips the story.
  $('log').addEventListener('click', () => {
    if (String(window.getSelection())) return; // let people copy text
    prompt.focus();
  });

  if (saved && state.log.length) {
    log.restore(state.log);
    log.print([line('dim', '(resumed)')]);
  }
  if (saved && state.savedAt) {
    const away = (Date.now() - state.savedAt) / 1000;
    if (away > AWAY_SECONDS) dream(away);
  }
  // Coming back to an open choice starts its timer again.
  if (PHX.threats.timed(state)) state.pending.left = PHX.threats.definition(state).seconds;
  for (const type of ['keydown', 'pointerdown', 'pointermove', 'touchstart', 'wheel']) {
    window.addEventListener(type, () => (lastSeen = Date.now()), { passive: true });
  }
  refresh();
  setInterval(step, TICK_MS);
  setInterval(persist, 15000);
  window.addEventListener('beforeunload', persist);
  document.addEventListener('visibilitychange', () => document.hidden && persist());
  if (!storage) say([line('warn', '[!] saving is unavailable in this browser session')]);
  prompt.focus();
})();
