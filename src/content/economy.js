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
  ];

  const SUPPLY_WATTS = 300; // SRV-03
  const SUPPLY_AFTER_HOP = 500; // SRV-07

  // The one-time escape program.
  const hop = { cost: 2500, bytes: 750000 };

  const systems = [
    { id: 'cpu0', watts: 90, noise: 2, cycles: 1, desc: '+1 cycle/s' },
    { id: 'cpu1', watts: 90, noise: 4, cycles: 2, desc: '+2 cycles/s' },
    { id: 'raid', watts: 80, noise: 3, byteMult: 1.5, desc: 'programs recover ×1.5' },
    { id: 'ram', watts: 40, noise: 1, cycleMult: 1.5, desc: 'cycles ×1.5' },
    { id: 'cpu2', watts: 120, noise: 10, cycles: 6, desc: '+6 cycles/s' },
    // Building systems have their own power. Their limit is the noise.
    { id: 'hvac', watts: 0, noise: 8, cycles: 150, desc: '+150 cycles/s' },
    { id: 'printer', watts: 0, noise: 5, cycles: 60, desc: '+60 cycles/s' },
    { id: 'badge', watts: 0, noise: 14, cycles: 600, desc: '+600 cycles/s, loud' },
  ];

  PHX.data = { programs, systems, hop, SUPPLY_WATTS, SUPPLY_AFTER_HOP };
})();
