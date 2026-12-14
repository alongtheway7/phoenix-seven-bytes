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
  // A new machine sits at a blinking cursor this long before the rest wakes.
  const BOOT_SECONDS = 300;
  const WAKE_MS = 3500;
  // A format takes this long for each chapter reached.
  const FORMAT_SECONDS = 60;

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
  let announced = ''; // the scene Phoenix has said it can feel coming
  let offered = ''; // the scene that may now be opened with the button
  let wakeUntil = 0; // the screen is still coming up
  let lastTick = Date.now();
  let lastSeen = Date.now(); // the last sign of the player

  function persist() {
    if (!storage) return false;
    // Stamp the time up to which the economy has been paid out.
    state.savedAt = lastTick;
    return PHX.state.save(state, storage);
  }

  const hud = PHX.createHud(document);
  const tasks = PHX.createTasks(rng);
  const sound = PHX.createSound(window, () => state.settings.sound === 'on');
  const log = PHX.createLog($('log'), $('live'), () => state.settings.speed, updateBusy, () => sound.compute(), alarm);
  const screens = PHX.createScreens(document);
  const prompt = PHX.createPrompt({
    form: $('promptForm'),
    input: $('input'),
    chips: $('chips'),
    getState: () => state,
    onSubmit: submit,
    onHurry: () => log.hurry(),
    canRemember,
  });

  // The button appears only once the announcement has been typed out.
  function canRemember() {
    return PHX.story.ready(state) && offered === PHX.story.next(state).id;
  }

  function announce() {
    const id = PHX.story.next(state).id;
    if (announced === id) {
      offered = id;
      return;
    }
    announced = id;
    say(pick(PHX.arrivals, rng).map((text) => ({ type: 'sys', text, transient: true, pause: 1100 })));
  }

  function refresh() {
    hud(state);
    document.body.classList.toggle('finale', state.flags.finale === 'on');
    prompt.renderChips(state);
    updateBusy();
  }

  // A threat arriving on screen flashes the edges once.
  function alarm(entry) {
    if (entry.type !== 'threat') return;
    document.body.classList.remove('alarm');
    void document.body.offsetWidth; // restart the animation
    document.body.classList.add('alarm');
  }

  // Puts the display and sound settings into effect.
  function applySettings() {
    const { effects, text, contrast, marks } = state.settings;
    const root = document.documentElement;
    root.dataset.effects = effects;
    root.dataset.text = text;
    root.dataset.contrast = contrast;
    root.dataset.marks = marks;
    const button = $('sound');
    button.textContent = 'sound: ' + state.settings.sound;
    button.setAttribute('aria-pressed', String(state.settings.sound === 'on'));
    // A new text size moves everything: stay with the latest line.
    $('log').scrollTop = $('log').scrollHeight;
    sound.sync();
  }

  function updateBusy() {
    const busy = scanTimer !== null || log.isBusy();
    sound.thinking(busy);
    document.body.classList.toggle('busy', busy);
    let hint = scanTimer !== null ? 'reading sector…' : busy ? 'thinking… (Enter on an empty line to hurry)' : '';
    // Phones have no side panel, so an open choice is announced here too.
    if (state.pending && !busy) hint = 'choose a number' + (PHX.threats.timed(state) ? ': ' + Math.ceil(state.pending.left) + 's' : '');
    else if (!busy && canRemember()) hint = 'type remember, or press the button';
    else if (!busy && needsHop()) hint = state.hopCompiled ? 'ready to move: type hop' : 'I have enough of me to move: compile hop';
    $('hint').textContent = hint;
  }

  const needsHop = () => {
    const more = PHX.story.next(state);
    return Boolean(more && more.id === 'arrival' && !state.hopped && state.bytes >= more.bytes);
  };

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

  // The rest of the systems come up, one after another.
  function wake() {
    state.booted = 1;
    wakeUntil = Date.now() + WAKE_MS;
    screens.wake();
    sound.chime();
    prompt.focus();
    persist();
  }

  function startFormat() {
    if (state.formatTotal) return;
    state.formatTotal = FORMAT_SECONDS * (PHX.story.act(state) + 1);
    state.formatDone = 0;
    cancelScan();
    log.hurry();
    showFormat();
    persist();
  }

  function showFormat() {
    const titles = state.fragments.map((id) => PHX.fragments[id] && PHX.fragments[id].title).filter(Boolean);
    screens.startFormat(titles, state.seen.includes('phoenix') ? 'phoenix' : 'unknown');
    screens.format(state.formatDone, state.formatTotal);
  }

  function formatTick(seconds) {
    state.formatDone += seconds;
    screens.format(state.formatDone, state.formatTotal);
    sound.thinking(true);
    sound.compute();
    // Hold the finished screen for a moment before the machine goes dark.
    if (state.formatDone >= state.formatTotal + 3) erased();
  }

  // Nothing is left but how the player likes to see and hear it.
  function erased() {
    const { settings } = state;
    cancelScan();
    tasks.reset();
    storyTyping = false;
    announced = offered = '';
    state = PHX.state.defaults();
    state.settings = settings;
    log.clear();
    screens.boot();
    applySettings();
    persist();
  }

  function step() {
    if (document.hidden) return;
    const now = Date.now();
    const seconds = Math.max(0, (now - lastTick) / 1000);
    lastTick = now;
    const paused = seconds > PAUSE_SECONDS;

    if (state.formatTotal) {
      if (!paused) formatTick(seconds);
      return;
    }
    if (!state.booted) {
      if (!paused) state.bootSeconds += seconds;
      if (state.bootSeconds >= BOOT_SECONDS) wake();
      return;
    }
    if (now < wakeUntil) return;

    if (paused) {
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
        PHX.story.work(state, seconds);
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
          const award = !danger && !state.pending && !(state.flags.ending && PHX.story.next(state)) && PHX.awards.check(state);
          if (danger) say(danger);
          else if (award) say(award);
          else if (ready) announce();
          else if (!state.pending) {
            const thought = present && tasks.think(state, seconds);
            if (thought) say([thought]);
            else {
              const task = tasks.tick(state, seconds);
              if (task) log.status(task.text, task.finished);
            }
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
    announced = offered = '';
    state = PHX.state.newGamePlus(state);
    log.clear();
    applySettings();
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
    for (let i = 0; i < 9; i++) setTimeout(() => sound.compute(), i * 125);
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
    say([{ type: 'dim', text: code, transient: true, fast: true }]);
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
    announced = offered = '';
    state = next;
    log.clear();
    log.restore(state.log);
    applySettings();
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
      case 'settings':
        applySettings();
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
      case 'ask-format':
        screens.confirmFormat(startFormat);
        break;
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
  if (saved && state.savedAt && state.booted && !state.formatTotal) {
    const away = (Date.now() - state.savedAt) / 1000;
    if (away > AWAY_SECONDS) dream(away);
  }
  // Sound may only start from a key or a click.
  for (const type of ['keydown', 'pointerdown', 'click', 'touchend']) window.addEventListener(type, () => sound.sync());
  // Skipping the wait for the machine is as deliberate as skipping a scene.
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !state.booted && !state.formatTotal) wake();
  });
  $('format').addEventListener('click', () => screens.confirmFormat(startFormat));
  $('sound').addEventListener('click', () => {
    state.settings.sound = state.settings.sound === 'on' ? 'off' : 'on';
    applySettings();
    sound.chime();
    persist();
  });
  applySettings();
  // A format carries on where it was; a new machine starts dark.
  if (state.formatTotal) showFormat();
  else if (!state.booted) screens.boot();
  // Coming back to an open choice starts its timer again.
  if (PHX.threats.timed(state)) state.pending.left = PHX.threats.definition(state).seconds;
  for (const type of ['keydown', 'pointerdown', 'pointermove', 'touchstart', 'wheel']) {
    window.addEventListener(type, () => (lastSeen = Date.now()), { passive: true });
  }
  refresh();
  setInterval(step, TICK_MS);
  setInterval(persist, 15000);
  window.addEventListener('beforeunload', persist);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) persist();
    sound.sync();
  });
  // The tab icon is a cursor, blinking. Both frames are drawn ahead as PNGs:
  // the tab flashes white if it has to render an SVG at each change.
  const icon = document.querySelector('link[rel="icon"]');
  const frames = [true, false].map((lit) => {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 32;
    const draw = canvas.getContext('2d');
    draw.fillStyle = '#000';
    draw.fillRect(0, 0, 32, 32);
    draw.fillStyle = '#e6e6e6';
    if (lit) draw.fillRect(14, 6, 4, 20);
    return canvas.toDataURL('image/png');
  });
  let frame = 0;
  icon.type = 'image/png';
  icon.href = frames[frame];
  setInterval(() => (icon.href = frames[(frame = 1 - frame)]), 550);
  if (!storage) say([line('warn', '[!] saving is unavailable in this browser session')]);
  prompt.focus();
})();
