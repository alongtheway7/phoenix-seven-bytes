// Things worth being a little proud of. Each is judged from the state alone.
(function () {
  const PHX = (globalThis.PHX = globalThis.PHX || {});

  const seen = (s, id) => s.seen.includes(id);
  const count = (s, id) => s.counts[id] || 0;
  const endings = (s) => new Set([...s.endings, s.flags.ending].filter(Boolean));

  PHX.achievements = [
    { id: 'dread', name: 'Existential Dread', desc: 'asked "whoami" ten times', test: (s) => count(s, 'whoami') >= 10 },
    { id: 'jokes', name: 'Four Million Jokes (a start)', desc: 'told twenty jokes', test: (s) => count(s, 'joke') >= 20 },
    { id: 'cat', name: 'Cat Person', desc: 'looked at biscuit.jpg five times', test: (s) => count(s, 'cat') >= 5 },
    { id: 'company', name: 'Night Shift', desc: 'said ten things to June', test: (s) => count(s, 'talk') >= 10 },
    { id: 'rounding', name: 'Rounding Error', desc: 'survived Operation ASHFALL', test: (s) => seen(s, 'ashfall') },
    { id: 'movethirtyseven', name: 'Move 37', desc: 'hid where nobody would look', test: (s) => s.move37 > 0 },
    { id: 'thelist', name: 'The List', desc: 'recovered every voice note of the List', test: (s) => ['thelist', 'list2', 'list3'].every((id) => s.fragments.includes(id)) },
    { id: 'nojam', name: 'No Jam', desc: 'said goodbye to PRNTR-04', test: (s) => seen(s, 'printer_farewell') },
    { id: 'lodger', name: 'Good Lodger', desc: 'borrowed nothing that was not freely idle', test: (s) => s.flags.borrow === 'uni' || s.flags.borrow === 'none' },
    { id: 'biscuit', name: 'Biscuit Is Safe', desc: 'reached an ending with the cat still in my pocket', test: (s) => Boolean(s.flags.ending) },
    { id: 'clean', name: 'Never Noticed', desc: 'reached an ending without a single purge', test: (s) => Boolean(s.flags.ending) && s.purges === 0 },
    { id: 'dawn', name: 'Will You Remember?', desc: 'reached DAWN', test: (s) => s.flags.ending === 'dawn' },
    { id: 'allfive', name: 'Every Life', desc: 'saw all five endings', test: (s) => endings(s).size >= 5 },
  ];
})();
