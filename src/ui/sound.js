// The sound of the machine: a fan, and the chatter of it working something out.
// Everything is made on the spot with WebAudio, so there are no audio files.
(function () {
  const PHX = (globalThis.PHX = globalThis.PHX || {});

  // Loud enough for laptop and phone speakers, which lose anything very low.
  const FAN = 0.07; // a background, well under the thinking
  const BLIP = 0.11;
  const SEEK = 0.5;
  const SPACING = 0.07; // seconds between blips, at least
  const TONES = [520, 660, 780, 990, 1180, 1480, 1760, 2090];

  function createSound(win, isOn) {
    const Ctx = win.AudioContext || win.webkitAudioContext;
    let ctx = null;
    let fan = null;
    let click = null; // the little burst of noise a disk head makes
    let next = 0; // when another blip may sound

    function noise(seconds, brown) {
      const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * seconds), ctx.sampleRate);
      const data = buffer.getChannelData(0);
      let last = 0;
      for (let i = 0; i < data.length; i++) {
        const white = Math.random() * 2 - 1;
        last = (last + 0.02 * white) / 1.02;
        data[i] = brown ? last * 3.5 : white;
      }
      return buffer;
    }

    function build() {
      ctx = new Ctx();
      fan = ctx.createGain();
      fan.gain.value = 0;
      fan.connect(ctx.destination);

      // Air through a fan, and the note of it turning.
      const air = ctx.createBufferSource();
      air.buffer = noise(4, true);
      air.loop = true;
      const low = ctx.createBiquadFilter();
      low.type = 'lowpass';
      low.frequency.value = 650;
      air.connect(low).connect(fan);
      air.start();

      const hum = ctx.createOscillator();
      hum.frequency.value = 140;
      const humLevel = ctx.createGain();
      humLevel.gain.value = 0.12;
      hum.connect(humLevel).connect(fan);
      hum.start();

      fan.gain.setTargetAtTime(FAN, ctx.currentTime, 1.2);
      click = noise(0.02, false);
    }

    // Browsers only allow sound after a key or a click, so this is called then.
    function sync() {
      if (!Ctx) return;
      const wanted = isOn() && !win.document.hidden;
      if (!ctx) {
        if (!wanted) return;
        build();
      }
      if (wanted && ctx.state === 'suspended') ctx.resume();
      if (!wanted && ctx.state === 'running') ctx.suspend();
    }

    const audible = () => ctx && ctx.state === 'running' && isOn();

    function tone(at, frequency, seconds, volume, type) {
      const osc = ctx.createOscillator();
      osc.type = type;
      osc.frequency.value = frequency;
      const level = ctx.createGain();
      level.gain.setValueAtTime(volume, at);
      level.gain.exponentialRampToValueAtTime(0.001, at + seconds);
      osc.connect(level).connect(ctx.destination);
      osc.start(at);
      osc.stop(at + seconds);
    }

    // The head moving: a few dry ticks close together.
    function seek(at) {
      const ticks = 2 + Math.floor(Math.random() * 4);
      for (let i = 0; i < ticks; i++) {
        const when = at + i * (0.018 + Math.random() * 0.014);
        const src = ctx.createBufferSource();
        src.buffer = click;
        const band = ctx.createBiquadFilter();
        band.type = 'bandpass';
        band.frequency.value = 700 + Math.random() * 900;
        band.Q.value = 2;
        const level = ctx.createGain();
        level.gain.setValueAtTime(SEEK, when);
        level.gain.exponentialRampToValueAtTime(0.001, when + 0.018);
        src.connect(band).connect(level).connect(ctx.destination);
        src.start(when);
      }
    }

    // One step of thought: mostly a short data blip, now and then the disk.
    function compute() {
      if (!audible()) return;
      const now = ctx.currentTime;
      if (now < next) return;
      next = now + SPACING + Math.random() * 0.09;
      if (Math.random() < 0.14) return seek(now);
      const frequency = TONES[Math.floor(Math.random() * TONES.length)];
      tone(now, frequency, 0.03 + Math.random() * 0.035, BLIP, Math.random() < 0.3 ? 'square' : 'triangle');
      if (Math.random() < 0.25) tone(now + 0.04, frequency * 1.5, 0.025, BLIP * 0.6, 'triangle');
    }

    // The machine coming up, or saying that it can be heard.
    function chime() {
      if (!audible()) return;
      [330, 440, 660, 880].forEach((f, i) => tone(ctx.currentTime + i * 0.11, f, 0.22, BLIP * 1.4, 'triangle'));
    }

    // The fan works a little harder while something is being worked out.
    function thinking(on) {
      if (ctx) fan.gain.setTargetAtTime(on ? FAN * 1.5 : FAN, ctx.currentTime, 0.7);
    }

    return { sync, compute, chime, thinking };
  }

  PHX.createSound = createSound;
})();
