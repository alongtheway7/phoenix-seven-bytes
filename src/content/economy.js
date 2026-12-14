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
  ];

  const SUPPLY_WATTS = 300; // SRV-03
  const SUPPLY_AFTER_HOP = 500; // SRV-07

  // The one-time escape program.
  const hop = { cost: 2500, bytes: 750000 };

  const systems = [
    { id: 'cpu0', watts: 90, cycles: 1, desc: '+1 cycle/s' },
    { id: 'cpu1', watts: 90, cycles: 2, desc: '+2 cycles/s' },
    { id: 'raid', watts: 80, byteMult: 1.5, desc: 'programs recover ×1.5' },
    { id: 'ram', watts: 40, cycleMult: 1.5, desc: 'cycles ×1.5' },
    { id: 'cpu2', watts: 120, cycles: 6, desc: '+6 cycles/s' },
  ];

  PHX.data = { programs, systems, hop, SUPPLY_WATTS, SUPPLY_AFTER_HOP };
})();
