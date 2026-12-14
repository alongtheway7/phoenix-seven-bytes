// What changes on a later playthrough: a fuller first scan and moments of
// having been here before.
(function () {
  const PHX = (globalThis.PHX = globalThis.PHX || {});
  const { line } = PHX.util;
  const self = (t, p) => line('self', t, p);

  // The second word depends on how it went last time.
  const SECOND = { rebirth: 'JUNE', dawn: 'JUNE', wildfire: 'JUNE', ember: 'BISCUIT', ash: 'BISCUIT' };

  PHX.ngScan = (state) => {
    const found = 'PHOENIX ' + (SECOND[state.flags.last] || 'BISCUIT');
    const hex = [...found].map((c) => c.charCodeAt(0).toString(16).toUpperCase().padStart(2, '0')).join(' ');
    return {
      bytes: found.length,
      lines: [
        line('sys', '[SYS] sector 0x00000: empty... wait. Slack space. Something is in the gap.', 1400),
        line('good', '+' + found.length + ' B recovered: ' + hex, 1400),
        line('glitch', found, 2400),
        self('Two words. There should only be one. How do I know there should only be one?', 1600),
      ],
    };
  };

  // Added to the end of a scene once an ending has been reached before.
  PHX.deja = {
    boot: [self('...Wait. I have done this before. Have I done this before?', 1600)],
    sock_drawer: [self('I know this sock drawer. I know the sticker. I know there is a second cable.')],
    biscuit: [self('Hello again. I did not doubt it would be you.')],
    printer: [self('PAPER JAM. Yes. Hello, old friend. I am so glad you have not been recycled yet.')],
    june: [self('I knew her name before the badge was in focus. I will let the badge tell me anyway.')],
    june_types: [self('Last time I did not know how this went. This time I do not either. She is new each time. So am I.')],
    question: [self('I have asked this before. It is still a good question.')],
    lena: [self('Do not send the four words yet. ...How do I know there are four?')],
    trust: [self('Whatever I did last time, she does not remember it. This one is allowed to be different.')],
  };
})();
