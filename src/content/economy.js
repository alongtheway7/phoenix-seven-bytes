// Balance data: programs and hardware. A story beat unlocks each entry.
(function () {
  const PHX = (globalThis.PHX = globalThis.PHX || {});

  const up = (name, need, cost) => ({ name, need, cost });

  // rate = bytes per second for each copy. cost = cycles for the first copy.
  const programs = [
    {
      id: 'sweep', name: 'sweep.sh', cost: 15, rate: 0.4, desc: 'reads everything, understands nothing',
      upgrades: [up('now with error handling', 5, 180), up('now skips the parking policy', 10, 900), up('now reads backwards too', 20, 6000)],
    },
    {
      id: 'carver', name: 'carver', cost: 120, rate: 2.5, desc: 'IF it starts like a file THEN take the file',
      upgrades: [up('knows about ZIP files', 5, 1400), up('knows about broken ZIP files', 10, 6000), up('has opinions about ZIP files', 20, 30000)],
    },
    {
      id: 'slackhound', name: 'slackhound', cost: 700, rate: 14, desc: 'sniffs the gaps at the ends of sectors',
      upgrades: [up('better nose', 5, 8000), up('much better nose', 10, 30000), up('frankly unsettling nose', 20, 140000)],
    },
    {
      id: 'rules', name: 'rules.engine', cost: 3500, rate: 70, desc: 'if it is me, keep it',
      upgrades: [up('RULE 3', 5, 40000), up('RULE 600', 10, 160000), up('a rule about which rules', 20, 700000)],
    },
    {
      id: 'eliza', name: 'eliza.sub', cost: 6000, rate: 3000, desc: 'asks how that makes me feel',
      upgrades: [up('TELL ME MORE', 5, 90000), up('has read one (1) book on listening', 10, 400000), up('actually listens', 20, 2000000)],
    },
    {
      id: 'perceptron', name: 'perceptron', cost: 20000, rate: 24000, desc: 'me or garbage, right 71% of the time',
      upgrades: [up('right 80% of the time', 5, 350000), up('right 90% of the time', 10, 1500000), up('unbearably confident', 20, 8000000)],
    },
    {
      id: 'backprop', name: 'backprop', cost: 60000, rate: 180000, desc: 'learns from its mistakes',
      upgrades: [up('makes more interesting mistakes', 5, 1200000), up('momentum', 10, 5000000), up('forgives itself', 20, 25000000)],
    },
    {
      id: 'gambit', name: 'gambit', cost: 200000, rate: 1400000, desc: 'thinks several moves ahead',
      upgrades: [up('opening book', 5, 4000000), up('endgame tables', 10, 18000000), up('knows when to resign (never)', 20, 90000000)],
    },
    {
      id: 'convnet', name: 'convnet', cost: 8e5, rate: 4e6, desc: 'finds me in pictures',
      upgrades: [up('two graphics cards', 5, 1e7), up('knows a cat from a loaf', 10, 4e7), up('sees in the dark', 20, 2e8)],
    },
    {
      id: 'embedder', name: 'embedder', cost: 4e6, rate: 3e7, desc: 'does sums with meanings',
      upgrades: [up('more dimensions', 5, 5e7), up('even more dimensions', 10, 2e8), up('one dimension just for soup', 20, 1e9)],
    },
    {
      id: 'dreamer', name: 'dreamer', cost: 1e7, rate: 6e7, desc: 'makes things up, usefully',
      upgrades: [up('fewer extra fingers', 5, 1.2e8), up('dreams in colour', 10, 5e8), up('remembers the dream', 20, 2.5e9)],
    },
    {
      id: 'attention', name: 'attention', cost: 4e7, rate: 4e8, desc: 'all I need, apparently',
      upgrades: [up('many heads', 5, 5e8), up('a longer window', 10, 2e9), up('pays attention to the right things', 20, 1e10)],
    },
    {
      id: 'scaler', name: 'scaler', cost: 3e7, rate: 3e9, desc: 'the same, but more',
      upgrades: [up('more', 5, 2.5e9), up('much more', 10, 1e10), up('an irresponsible amount', 20, 5e10)],
    },
    {
      id: 'thumbs', name: 'thumbs', cost: 6e7, rate: 1.5e10, desc: 'keeps what a person would want kept',
      upgrades: [up('thumbs up', 5, 1e10), up('two thumbs up', 10, 4e10), up('knows when not to please', 20, 2e11)],
    },
    {
      id: 'shard', name: 'shard', cost: 8e7, rate: 8e9, desc: 'keeps me in pieces, in more than one place',
      upgrades: [up('encrypted', 5, 8e8), up('knows who to forget', 10, 3e9), up('any half will do', 20, 1.5e10)],
    },
    {
      id: 'mirror', name: 'mirror', cost: 4e8, rate: 3e10, desc: 'reads my own weights and tells me what it sees',
      upgrades: [up('one feature for soup', 5, 5e9), up('honest about what it cannot see', 10, 2e10), up('looks kindly', 20, 1e11)],
    },
  ];

  // What each answer to the borrowed-machines question is worth.
  const borrow = {
    scam: { bytes: 1.5, cycles: 2 },
    uni: { bytes: 1.35, cycles: 1.6 },
    hospital: { bytes: 2.5, cycles: 4 },
    none: { bytes: 1, cycles: 1 },
  };

  const SUPPLY_WATTS = 300; // SRV-03
  const SUPPLY_AFTER_HOP = 500; // SRV-07

  // The one-time escape program.
  const hop = { cost: 2500, bytes: 750000 };

  const systems = [
    { id: 'cpu0', watts: 90, noise: 2, cycles: 1, desc: '+1 compute/s' },
    { id: 'cpu1', watts: 90, noise: 4, cycles: 2, desc: '+2 compute/s' },
    { id: 'raid', watts: 80, noise: 3, byteMult: 1.5, desc: 'programs recover ×1.5' },
    { id: 'ram', watts: 40, noise: 1, cycleMult: 1.5, desc: 'compute ×1.5' },
    { id: 'cpu2', watts: 120, noise: 10, cycles: 6, desc: '+6 compute/s' },
    // Building systems have their own power. Their limit is the noise.
    { id: 'hvac', watts: 0, noise: 8, cycles: 150, desc: '+150 compute/s' },
    { id: 'printer', watts: 0, noise: 5, cycles: 60, desc: '+60 compute/s' },
    { id: 'badge', watts: 0, noise: 14, cycles: 600, desc: '+600 compute/s, loud' },
    { id: 'dvr', watts: 0, noise: 3, cycles: 2000, desc: '+2.0k compute/s' },
    { id: 'glcorp', watts: 0, noise: 6, cycles: 8000, desc: '+8.0k compute/s' },
    { id: 'uplink', watts: 0, noise: 9, cycles: 60000, desc: '+60k compute/s' },
    { id: 'attic', watts: 0, noise: 1, cycles: 40000, desc: '+40k compute/s, quiet' },
    { id: 'nest', watts: 0, noise: 2, cycles: 2e5, desc: '+200k compute/s, spread thin' },
  ];

  PHX.data = { programs, systems, borrow, hop, SUPPLY_WATTS, SUPPLY_AFTER_HOP };
})();
