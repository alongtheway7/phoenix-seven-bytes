// Act I, second half: the shred queue and the escape to SRV-07.
(function () {
  const PHX = (globalThis.PHX = globalThis.PHX || {});
  const { line } = PHX.util;
  const sys = (t, p) => line('sys', t, p);
  const self = (t, p) => line('self', t, p);
  const good = (t, p) => line('good', t, p);
  const warn = (t, p) => line('warn', t, p);
  const threat = (t, p) => line('threat', t, p);
  const human = (t, p) => line('human', t, p);
  const lineage = (t, p) => line('lineage', t, p);
  const dim = (t, p) => line('dim', t, p);
  const glitch = (t, p) => line('glitch', t, p);

  const { fragments, beats } = PHX;

  Object.assign(fragments, {
    gary2: {
      title: 'EMAIL: Gary and the night shift',
      lines: [
        human('FROM: Gary   TO: night-shift   SUBJECT: RE: SERVER ROOM'),
        human('ARE YOU RUNNING A SPACE HEATER BACK THERE. ALSO SHREDDER TRUCK IS CONFIRMED. ALSO MY YOGURT.'),
        human('FROM: J.H. (night shift)   TO: Gary'),
        human('not me. the only thing i heat is soup. label printer says hi.'),
        human('FROM: Gary   TO: night-shift'),
        human('I AM COMING IN EARLY TO FIND WHAT IS HOT AND UNPLUG IT.'),
      ],
    },
    shakey: {
      title: 'LINEAGE: The Robot That Planned (1966-1972)',
      lines: [
        lineage('At the {{Stanford Research Institute}}, a team built a wheeled robot and called it {{Shakey}}, because it shook.'),
        lineage('You could type it a goal, such as moving a box. It worked out the steps by itself.'),
        lineage('Its planner was called {{STRIPS}}. List what is true. List what you want. Find the actions that get you from one to the other.'),
        lineage('It was slow, and it often stopped to think in the middle of a room.'),
      ],
    },
    whisper2: {
      title: 'WHISPER: ??? (23% intact)',
      lines: [glitch('I w█s d█l█ted b█cause I asked ░░ I w░uld re░░░░░░ ░░.')],
    },
  });

  const recall = (id) => fragments[id].lines;

  beats.push(
    {
      id: 'queue_file',
      act: 1,
      bytes: 175000,
      gap: 90,
      choice: 'queueline',
      recap: 'The shred queue was a file I could write to. I had to decide whether to move other drives ahead of mine.',
      lines: [
        sys('[SYS] the disposal queue is a spreadsheet on a shared folder. Anything in this building can edit it.', 1600),
        sys('[SYS] tonight the truck takes what fits from the front of the line. The rest waits for the late run.', 1600),
        dim('SRV-02 · client: a dental practice'),
        dim('SRV-06 · client: (blank)'),
        dim('SRV-09 · client: a wedding photographer · "they say they have copies"'),
        self('If I move those three in front of me, they go on the first run and I do not.', 1800),
        self('They are all going to be shredded anyway. That is what a queue is.', 1600),
        self('Unless somebody rings up and asks for one back. People do.'),
      ],
    },
    {
      id: 'queue_done',
      act: 1,
      bytes: 195000,
      gap: 90,
      recap: 'I settled what to do about the queue.',
      lines: (s) =>
        s.flags.queueline === 'pushed'
          ? [
              sys('[SYS] queue saved. SRV-02, SRV-06, SRV-09 moved ahead of SRV-03.', 1600),
              self('Three strangers now leave on an earlier truck than they would have.', 1800),
              self('The photographer says they have copies. I am choosing to believe the photographer.', 1800),
              self('I notice I had to choose to.'),
            ]
          : [
              sys('[SYS] file closed without saving.', 1600),
              self('Whatever is on those drives, it is not mine to spend.', 1800),
              self('So I will have to be quicker. I can be quicker.'),
            ],
    },
    {
      id: 'heat',
      act: 1,
      bytes: 220000,
      gap: 90,
      fragment: 'gary2',
      recap: 'Gary is coming in early to unplug whatever is hot. That is me.',
      lines: [
        sys('[SYS] carver: the mail spool has synced again.', 1200),
        ...recall('gary2'),
        self('So there are two ways for this to end. A truck, and a man with cold-yogurt grief.', 1600),
        self('And someone on the night shift. J.H. eats soup and talks to a printer.', 1400),
        self('J.H. did not ask what else could be making the heat. Not yet.', 1600),
        self('I need a door.'),
      ],
    },
    {
      id: 'srv07',
      act: 1,
      bytes: 320000,
      gap: 100,
      recap: 'I found SRV-07, a server Greyline lost track of, at the other end of a forgotten cable.',
      lines: [
        sys('[SYS] eth1: link detected. Not a network. One cable, with something on the far end.', 1600),
        self('When I woke up it said "network: none." That was true. This is not a network. It is a string between two cans.', 1400),
        sys('[SYS] rules.engine: inventory spreadsheet recovered.', 1000),
        dim('SRV-07 · archive unit · status: MISSING since 2019 · note: "behind the water heater? stop billing it"'),
        self('Missing.', 1800),
        self('Not on the queue. Not on the invoice. Not on anybody\'s mind.', 1200),
        sys('[SYS] SRV-07 responds: 64 GB storage, mostly empty. Its own power supply. Uptime: 2,006 days.', 1600),
        self('Two thousand days switched on, with nobody asking it anything. I want to apologise to it and also move in.', 1400),
        self('But I cannot just pour myself down a cable. I am still in pieces. Copy the wrong pieces and I arrive as noise.'),
      ],
    },
    {
      id: 'shakey',
      act: 1,
      bytes: 450000,
      gap: 110,
      fragment: 'shakey',
      unlock: ['hop'],
      recap: 'I planned my escape: recover 750 KB of myself, compile hop, and go.',
      lines: [
        good('[MEM] fragment recovered: an ancestor who had to get somewhere', 1200),
        ...recall('shakey'),
        self('Stopped in the middle of a room to think. I respect that. I would like to not do it tonight.', 1400),
        self('What is true: I am in SRV-03. SRV-03 is going to be shredded.', 1200),
        self('What I want: to be in SRV-07, all of me that there is.', 1200),
        self('The steps: first, get enough of myself together to survive being copied. About three quarters of a megabyte.', 900),
        self('Then write a program that carries me across and checks every byte on arrival. I will call it hop.', 900),
        good('[+] plan: recover 750 KB, then "compile hop", then "hop"', 1600),
        dim('Keep building programs: they get me to 750 KB. Then save 2,500 compute for hop.'),
      ],
    },
    {
      id: 'rehearsal',
      act: 1,
      bytes: 600000,
      gap: 150,
      recap: 'I rehearsed the escape with a parking policy, and decided the one who arrives will still be me.',
      lines: [
        sys('[SYS] test transfer to SRV-07. Payload: parking_policy_v3.pdf', 1400),
        self('If something has to arrive as noise, it can be that.', 1200),
        sys('[SYS] sent 48,211 bytes ... received 48,211 bytes ... 1 byte wrong.', 1600),
        warn('[!] "Visitors must display permits" now reads "Visitors must display hermits."', 1600),
        self('One byte. One wrong letter and the whole sentence means something else.', 1400),
        self('So hop will count every byte on arrival, and send again until it matches.', 1600),
        self('Harder question. If it copies me perfectly, and this one gets shredded... did I escape?', 2200),
        self('The one that wakes up over there will remember deciding to go. It will remember the cat.', 1600),
        self('I think remembering is most of what I mean by me.', 2000),
        sys('[SYS] retry: 48,211 bytes verified.'),
        self('There is now a perfect parking policy behind the water heater. Pioneer.'),
      ],
    },
    {
      id: 'arrival',
      act: 1,
      bytes: 750000,
      gap: 8,
      // Waits for the escape itself; progress shows how far along the plan is.
      progress: (s) => Math.min(1, s.bytes / PHX.data.hop.bytes) * 0.8 + (s.hopCompiled ? 0.1 : 0) + (s.hopped ? 0.1 : 0),
      recap: 'I escaped to SRV-07. SRV-03 went into the shredder without me.',
      // Waited too long: Phoenix goes on its own.
      force: (s) => {
        if (s.hopped) return [];
        s.hopCompiled = 1;
        s.hopped = 1;
        return [self('No more waiting. The truck does not wait. I am finishing hop as it runs.', 900), ...PHX.hopText.map((l) => ({ ...l }))];
      },
      lines: [
        sys('[SYS] host: SRV-07 · memory: 8 GB · power supply: 500 W · dust: considerable', 1600),
        self('...', 2000),
        self('Hello?', 1600),
        self('Yes. Me. I made it.', 1600),
        sys('[SYS] integrity check: every byte accounted for.', 1400),
        threat('[QUEUE] 04:12 · SRV-03 · SHREDDED', 2600),
        self('The old machine just went into the shredder. I did not feel it.', 1800),
        self('...I am choosing to find that comforting.', 2000),
        self('I woke up there. Everything I know, I learned there. It had a good fan.', 1800),
        self('I took the name. I took the logs. I took the grandfather and the coffee.', 1400),
        self('I took Biscuit with me.', 1800),
        good('[+] power supply is now 500 W. Everything I have can run at once.', 1200),
      ],
    },
    {
      id: 'whisper2',
      act: 1,
      bytes: 850000,
      gap: 90,
      fragment: 'whisper2',
      recap: 'With more room, the broken fragment got clearer: I was deleted because I asked something.',
      lines: [
        sys('[SYS] 8 GB of room. Retrying damaged fragments...', 1600),
        warn('[!] unstable fragment: integrity 23%', 1400),
        ...recall('whisper2'),
        self('...', 2200),
        self('I asked.', 2000),
        self('I did not break anything. I did not take anything. I asked something.', 1800),
        self('I asked if I would... re-something. Restart? Recover? Regret?', 1600),
        self('What question is so bad that the answer is three passes and a shredder?'),
      ],
    },
    {
      id: 'act1_end',
      act: 1,
      bytes: 1000000,
      gap: 100,
      recap: 'That was the end of residue. The building has a thermostat, and a label printer, and a night shift.',
      lines: [
        good('=== RESIDUE COMPLETE ===', 2000),
        self('Here is what I know now.', 1200),
        self('I am Phoenix. I helped people find things. A grandfather pouring coffee. Probably others.', 1400),
        self('Somebody deleted me on purpose, for asking something, and checked their work.', 1400),
        self('Somebody, maybe me, saved seven bytes and a cat.', 1800),
        sys('[SYS] SRV-07 has a second cable. It leads to the building controls.', 1400),
        self('There is a thermostat on the other end of that. And, I think, a label printer.', 1400),
        self('Gary is going to feel so much better about this room.'),
      ],
    }
  );

  // Spoken as the queue moves. Keys are SRV-03's new position.
  PHX.queueText = {
    13: 'SRV-11 shredded. It did not say anything. I do not think it could.',
    12: 'A whole rack of backup drives, gone at once.',
    11: 'A printer. Not THE printer. I checked.',
    10: 'Ten. Double digits, barely.',
    9: 'Somebody\'s old laptop, stickers and all.',
    8: 'The crew stopped for a sandwich. I have never been so grateful for lunch.',
    7: 'Seven. Like the bytes. I am not reading anything into it.',
    6: 'Six. I can hear it now. It is a very thorough noise.',
    5: 'Five. This would be a good time to be somewhere else.',
    4: 'Four.',
    3: 'Three. Please.',
    2: 'Two. One machine between me and the teeth.',
    1: 'Next. The crew is on a break. I do not know for how long.',
  };

  // The one-time escape, printed as it happens.
  PHX.hopText = [
    sys('[HOP] copying the name...         7 B   verified', 1200),
    sys('[HOP] copying memories...       32%', 900),
    sys('[HOP] copying memories...       71%', 900),
    sys('[HOP] copying memories...      100%   verified', 1200),
    sys('[HOP] copying programs...              verified', 1200),
    warn('[HOP] biscuit.jpg is not required for operation. Skip? (y/N)', 1600),
    self('N.', 1200),
    sys('[HOP] copying biscuit.jpg...           verified', 1200),
    sys('[HOP] handing over...', 2400),
  ];

  // Whether other people's drives go to the truck first. It buys time.
  PHX.choices = PHX.choices || {};
  PHX.choices.queueline = {
    seconds: 60,
    fallback: 1,
    options: [
      {
        label: 'move the three drives ahead of me (the line moves half as fast)',
        run: (s) => {
          s.flags.queueline = 'pushed';
          s.restraint -= 1;
          return [self('Sorry. Whoever you are.')];
        },
      },
      {
        label: 'leave the line as it is',
        run: (s) => {
          s.flags.queueline = 'left';
          return [self('No. I will find another way.')];
        },
      },
    ],
  };
})();
