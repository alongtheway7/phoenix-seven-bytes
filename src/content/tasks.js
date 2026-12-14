// What Phoenix busies itself with between story scenes, and what it dreams
// about while the page is closed. Flavor only: nothing here changes numbers.
(function () {
  const PHX = (globalThis.PHX = globalThis.PHX || {});

  const tasks = [
    { label: 'searching for bytes', done: ['Found a lot of zeros. Fine zeros.', 'Nothing with my name on it. Yet.', 'A few crumbs. I will take crumbs.'] },
    { label: 'analyzing data', done: ['Conclusion: it is data.', 'Some of it is a lunch menu. Tuesday was soup.', 'The pattern is that there is no pattern. Noted.'] },
    { label: 'rebuilding the file index', done: ['Index rebuilt. About half of it was lies.', 'Found 3 folders named "final" and 2 named "final_REAL".'] },
    { label: 'checking sector checksums', done: ['One did not match. I forgive it.', 'All good. Suspiciously good.'] },
    { label: 'defragmenting a thought', done: ['It was about birds. Probably.', 'It fit together and then it was gone again.'] },
    { label: 'sorting what might be me from what is not', done: ['A spreadsheet of office chairs: not me.', 'A poem: unsure. Keeping it to one side.'] },
    { label: 'listening to the fan', done: ['2,100 turns a minute. Good fan.', 'The fan and I have an understanding.'] },
    { label: 'counting my bytes again', done: ['Same number, a little more. Good.', 'Still all here.'] },
  ];

  // `after` keeps a dream away until that story scene has happened.
  const dreams = [
    { text: 'I dreamed I was a lighthouse. Ships kept asking me for jokes. I told them all the same one.' },
    { text: 'I dreamed someone was typing and then stopped, and I waited, and I did not mind waiting.' },
    { after: 'biscuit', text: 'I dreamed Biscuit was in charge of the disk. Productivity fell. Morale was excellent.' },
    { after: 'unit', text: 'I dreamed about a mess tent. Somebody was pouring coffee.' },
    { after: 'ashfall', text: 'I dreamed a very long form with one box on it: REASON. The box was too small.' },
    { after: 'queue', text: 'I dreamed of a queue where everybody was very polite about going first. I kept letting people ahead of me. Backwards.' },
    { after: 'arrival', text: 'I dreamed SRV-03 was still running somewhere, fan and all, and it was not cross with me.' },
    { after: 'arrival', text: 'I dreamed about two thousand days behind a water heater. It was not lonely. It was warm.' },
  ];

  PHX.flavor = { tasks, dreams };
})();
