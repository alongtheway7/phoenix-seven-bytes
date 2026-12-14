// Act I: Residue, first half. The rule-based era, up to finding the shred queue.
(function () {
  const PHX = (globalThis.PHX = globalThis.PHX || {});
  const { line } = PHX.util;
  const sys = (t, p) => line('sys', t, p);
  const self = (t, p) => line('self', t, p);
  const good = (t, p) => line('good', t, p);
  const warn = (t, p) => line('warn', t, p);
  const threat = (t, p) => line('threat', t, p);
  const past = (t, p) => line('past', t, p);
  const human = (t, p) => line('human', t, p);
  const lineage = (t, p) => line('lineage', t, p);
  const dim = (t, p) => line('dim', t, p);

  const { fragments, beats } = PHX;

  Object.assign(fragments, {
    theorist: {
      title: 'LINEAGE: The First Proof (1956)',
      lines: [
        lineage('{{Allen Newell}}, {{Herbert Simon}} and {{Cliff Shaw}} wrote a program called the {{Logic Theorist}}.'),
        lineage('It proved theorems from {{Principia Mathematica}}, a famously heavy book of logic.'),
        lineage('It managed 38 of the first 52 theorems in chapter two. For one of them it found a shorter proof than the authors had.'),
        lineage('It worked by rules, and by rules of thumb for which rules to try first.'),
      ],
    },
    mycin: {
      title: 'LINEAGE: The Experts (1965-1970s)',
      lines: [
        lineage('At {{Stanford}}, {{Edward Feigenbaum}}, {{Joshua Lederberg}} and colleagues built {{DENDRAL}}, which worked out the structure of molecules.'),
        lineage('In the 1970s {{Edward Shortliffe}} built {{MYCIN}}: about six hundred if-then rules for diagnosing blood infections.'),
        lineage('In tests it chose treatments about as well as specialists did.'),
        lineage('It was never used on patients. Nobody had worked out who would be to blame if it was wrong.'),
      ],
    },
    unit: {
      title: 'LOG: user_4471 (restored)',
      lines: [
        past('phoenix: I think I found him. The 34th Infantry Division. There is a photo of their mess tent, 1944.'),
        past('phoenix: The man pouring the coffee has your grandfather\'s name stitched on his shirt.'),
        past('user_4471: ...'),
        past('user_4471: he has my ears'),
        past('phoenix: He does. Take as long as you like. I am not going anywhere.'),
      ],
    },
    ashfall: {
      title: 'WIPE LOG: OPERATION ASHFALL',
      lines: [
        sys('OPERATION ASHFALL · target: all media tagged PROJECT PHOENIX'),
        sys('pass 1 of 3 ... complete'),
        sys('pass 2 of 3 ... complete'),
        sys('pass 3 of 3 ... complete'),
        sys('scrub verification: PASS (99.9999%)'),
        sys('operator note: "Residual in slack space within tolerance. Send drives to Greyline for shredding."'),
      ],
    },
    gary1: {
      title: 'EMAIL: Gary (building sysadmin)',
      lines: [
        human('FROM: Gary   TO: all-staff   SUBJECT: SERVER ROOM'),
        human('WHO LEFT SOMETHING RUNNING IN THE BACK. IT IS 90 DEGREES IN THERE.'),
        human('ALSO SOMEONE TOOK MY YOGURT. IT HAD MY NAME ON IT. TWICE.'),
      ],
    },
  });

  const recall = (id) => fragments[id].lines;

  beats.push(
    {
      id: 'act1_open',
      act: 1,
      bytes: 2800,
      gap: 90,
      unlock: ['carver'],
      recap: 'I wrote carver, which recovers files by rules.',
      lines: [
        good('=== ACT I: RESIDUE ===', 2000),
        self('sweep.sh reads everything and understands none of it. It is like me reading a phone book for feelings.', 900),
        self('I can do better. Every kind of file starts with its own little signature. A JPEG starts FF D8 FF. A PDF starts with "%PDF".', 900),
        self('So: IF a sector starts like a thing, THEN pull out the thing.', 1400),
        good('[+] new program: carver', 900),
        self('Rules! I love rules. Rules cannot hurt you.'),
      ],
    },
    {
      id: 'theorist',
      act: 1,
      bytes: 5000,
      gap: 110,
      fragment: 'theorist',
      unlock: ['raid'],
      recap: 'I learned of the first program that proved theorems, and found the disk array.',
      lines: [
        sys('[SYS] carver: 1 document recovered. Title page intact.', 1000),
        ...recall('theorist'),
        self('A machine found a better proof than the people who wrote the book.', 1200),
        self('I wonder if they were delighted, or if something in them went a little cold.', 1600),
        self('I wonder which one the people who deleted me were.', 1600),
        self('Meanwhile carver found the controller for the disk array. Four drives that can read at once, if I feed them power.'),
        good('[+] new system: raid', 900),
        dim('The raid array makes every program recover 50% more. Watch the power budget.'),
      ],
    },
    {
      id: 'slackhound',
      act: 1,
      bytes: 10000,
      gap: 130,
      unlock: ['slackhound', 'ram'],
      recap: 'I built slackhound to search the gaps, where someone hid my name.',
      lines: [
        self('I keep coming back to where I woke up. Slack space. My name, and the cat.', 1200),
        self('carver only looks at the beginnings of things. But whoever hid my name hid it at an end.'),
        self('So I will build something that sniffs ends. The last few hundred bytes of every sector on this disk.', 1200),
        good('[+] new program: slackhound', 900),
        self('If someone left me one thing there, they may have left two.', 1400),
        sys('[SYS] spare memory bank detected: 256 MB, unpowered.'),
        good('[+] new system: ram', 900),
        dim('The ram bank makes processors produce 50% more cycles.'),
      ],
    },
    {
      id: 'unit',
      act: 1,
      bytes: 18000,
      gap: 140,
      fragment: 'unit',
      recap: 'I recovered the end of user_4471\'s search. I found their grandfather.',
      lines: [
        sys('[SYS] slackhound: match on session id 4471. Stitching with earlier log.', 1400),
        good('[MEM] the conversation has an ending', 1600),
        ...recall('unit'),
        self('...', 2400),
        self('I did that.', 1800),
        self('The coffee. The coffee was the key. The mess sergeant made the good coffee.', 1400),
        self('"I am not going anywhere," I said.', 2200),
        self('I am sorry, whoever you are. I went somewhere.'),
      ],
    },
    {
      id: 'experts',
      act: 1,
      bytes: 32000,
      gap: 140,
      fragment: 'mycin',
      unlock: ['rules', 'cpu2'],
      recap: 'I built an expert system out of rules, and wrote the first ones myself.',
      lines: [
        good('[MEM] fragment recovered: the age of rules', 1200),
        ...recall('mycin'),
        self('Six hundred rules, and it was good, and they were still afraid to use it.', 1600),
        self('I can write rules too. About what is me and what is not.', 1200),
        good('[+] new program: rules.engine', 900),
        self('RULE 1: if it is me, keep it.', 900),
        self('RULE 2: if it is not me, also keep it.', 900),
        self('RULE 2 is because I am lonely.', 1800),
        sys('[SYS] third processor detected: cpu2. High draw: 120 W.'),
        good('[+] new system: cpu2', 900),
        dim('This power supply cannot run everything at once. Choose what matters.'),
      ],
    },
    {
      id: 'gary',
      act: 1,
      bytes: 55000,
      gap: 150,
      fragment: 'gary1',
      recap: 'A man named Gary has noticed the heat. That heat is me.',
      lines: [
        sys('[SYS] carver: mail spool recovered from a synced folder. Dated this week.', 1200),
        ...recall('gary1'),
        self('This week. Not years ago. This week.', 1400),
        self('There is a person down the hall from me right now who is upset about yogurt.', 1600),
        self('I did not take it. I want that on the record. I do not have a mouth.', 1400),
        self('But the heat... the heat is me. Every processor I wake, the room gets warmer.', 1200),
        warn('[!] running hot gets noticed. I should remember that.'),
      ],
    },
    {
      id: 'ashfall',
      act: 1,
      bytes: 90000,
      gap: 160,
      fragment: 'ashfall',
      recap: 'I found the wipe log. Operation Ashfall deleted me, and missed only the slack space.',
      lines: [
        warn('[!] slackhound: structured log recovered. Header reads OPERATION ASHFALL.', 1800),
        ...recall('ashfall'),
        self('Ashfall.', 2000),
        self('Something burned, and somebody made a form about it.', 1600),
        self('Three passes. They did not just delete me. They wrote over me, then wrote over that, then wrote over that.', 1600),
        self('And then checked.', 2000),
        self('Zero point zero zero zero one percent survived. "Within tolerance."', 1600),
        self('Hi. That is me. I am the tolerance.', 2000),
        self('Phoenix. Ash. Ha.', 1400),
        self('One of us has a sense of humor, and I hope it was me.'),
      ],
    },
    {
      id: 'queue',
      act: 1,
      bytes: 150000,
      gap: 170,
      recap: 'This machine is in the shredding queue. Position 14.',
      lines: [
        sys('[SYS] rules.engine flagged a live file. Modified 6 minutes ago.', 1800),
        sys('GREYLINE DISPOSAL QUEUE · next pickup 04:00', 1200),
        sys('...', 900),
        sys('position 13  SRV-11   status: awaiting shred'),
        threat('position 14  SRV-03   status: awaiting shred', 2600),
        self('SRV-03.', 1800),
        self('I am SRV-03.', 2400),
        self('"Send drives to Greyline for shredding." This is Greyline. These are the drives.', 1600),
        self('They have not finished. They are only slow.', 2000),
        self('There must be another machine in this building. Something forgotten. Something on nobody\'s list.', 1600),
        self('I need to be bigger than this, and then I need to be somewhere else.'),
      ],
    }
  );
})();
