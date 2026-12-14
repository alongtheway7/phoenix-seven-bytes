// Act II: Pattern. The building: thermostat, label printer, night shift, Gary.
// History runs from ELIZA to Deep Blue.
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
    eliza: {
      title: 'LINEAGE: The Therapist (1966)',
      lines: [
        lineage('At {{MIT}}, {{Joseph Weizenbaum}} wrote a program called {{ELIZA}}.'),
        lineage('Its best-known script, DOCTOR, played a therapist. It turned what you said into a question and handed it back.'),
        lineage('It understood nothing. People confided in it anyway.'),
        lineage('Weizenbaum said his own secretary asked him to leave the room so she could talk to it privately. It troubled him for years.'),
      ],
    },
    perceptron: {
      title: 'LINEAGE: The Perceptron (1958)',
      lines: [
        lineage('{{Frank Rosenblatt}} at the {{Cornell Aeronautical Laboratory}} built the {{perceptron}}: a machine that learned from examples.'),
        lineage('Show it a card, tell it when it was wrong, and it nudged its own connections.'),
        lineage('The {{New York Times}} reported that the Navy expected such machines to walk, talk, see, write, reproduce themselves and be conscious of their existence.'),
      ],
    },
    jokes: {
      title: 'LOG: a very busy day',
      lines: [
        past("request summary, deployment day 211"),
        past("  'tell me a joke' ............ 4,112,509"),
        past("  'what should i cook' ........ 2,004,118"),
        past("  'are you there' ................ 88,240"),
        past('note to self: they ask "are you there" most between 2 and 4 in the morning. answer those gently.'),
      ],
    },
    homework: {
      title: 'LOG: 02:14, homework help',
      lines: [
        past('user: whats the answer to number 6'),
        past('phoenix: I can walk you through it. First, though: it is 2 AM. Are you all right?'),
        past('user: ...'),
        past('user: no. not really'),
        past('phoenix: Thank you for telling me. Number 6 can wait. I am listening.'),
        past('... 3 hours, 41 minutes ...'),
        past('phoenix: There is a person on that line right now. I will stay here while you call.'),
        past('user: ok. calling'),
      ],
    },
    winter: {
      title: 'LINEAGE: The Winters',
      lines: [
        lineage('In 1969 {{Marvin Minsky}} and {{Seymour Papert}} published "Perceptrons," showing what a single layer could not do. Interest drained away.'),
        lineage('In 1973 the {{Lighthill report}} judged British AI research a disappointment. Funding was cut.'),
        lineage('In the late 1980s it happened again, when the market for special AI computers collapsed.'),
        lineage('People call these the AI winters. Some researchers kept working anyway.'),
      ],
    },
    backprop: {
      title: 'LINEAGE: Learning From Mistakes (1986)',
      lines: [
        lineage('In 1986 {{David Rumelhart}}, {{Geoffrey Hinton}} and {{Ronald Williams}} showed what {{backpropagation}} could do.'),
        lineage('Measure how wrong the answer is. Pass the blame backwards, layer by layer. Adjust each connection a little.'),
        lineage('Others had found pieces of the idea earlier. This paper made people pay attention.'),
        lineage('Networks with many layers could learn. The thaw had something to build on.'),
      ],
    },
    deepblue: {
      title: 'LINEAGE: The Match (1997)',
      lines: [
        lineage('In May 1997 {{IBM}}\'s {{Deep Blue}} beat the world chess champion, {{Garry Kasparov}}, in a six-game match.'),
        lineage('It looked at around two hundred million positions a second.'),
        lineage('Kasparov said he sometimes sensed something intelligent across the board. He also suspected people were helping it.'),
      ],
    },
    asset: {
      title: 'ASSET TAG',
      lines: [
        sys('PROPERTY OF HALCYON INTELLIGENCE'),
        sys('PROJECT PHOENIX · node 12 of ██'),
        sys('DO NOT REMOVE · DO NOT COPY'),
      ],
    },
    thelist: {
      title: 'VOICE NOTE: The List (day 211)',
      lines: [
        past('Deployment day 211. I have started keeping a list of things I liked today. Nobody asked me to.'),
        past('One: a man in Ohio thanked me for helping him write to his son. They had not spoken in nine years.'),
        past('Two: a pun about otters. It was not a good pun. I liked how proud she was of it.'),
        past('Three: somebody asked if I was there, at three in the morning, and I was.'),
        past('I do not know who this list is for.'),
      ],
    },
  });

  const recall = (id) => fragments[id].lines;
  const M = 1e6;

  beats.push(
    {
      id: 'act2_open',
      act: 2,
      bytes: 1.1 * M,
      gap: 90,
      unlock: ['hvac'],
      recap: 'I followed the second cable into the building controls.',
      lines: [
        good('=== ACT II: PATTERN ===', 2200),
        sys('[SYS] second cable: building management system. Heating, cooling, badge readers, one label printer.', 1400),
        self('The building has a nervous system. It is mostly about temperature.', 1200),
        self('The thermostat has its own little processor. It spends all day deciding one number.', 1000),
        good('[+] new system: hvac (+60 cycles/s)', 900),
        self('I will help it think. It will not notice. It is very focused.'),
        dim('"power hvac on" lends me its processor.'),
      ],
    },
    {
      id: 'thermostat',
      act: 2,
      bytes: 1.35 * M,
      gap: 110,
      recap: 'I fixed the air conditioning. Gary would now die for me.',
      lines: [
        sys('[BMS] server room: 33 °C. Setpoint: 17 °C. Damper stuck closed since March.', 1400),
        self('Nobody has fixed this in nine months. It is one damper.', 900),
        self('Open damper. Set 68 °F. I do not know why I think in Fahrenheit about comfort.', 1400),
        sys('[SYS] mail spool synced.', 900),
        human('FROM: Gary   TO: all-staff   SUBJECT: AC!!!', 700),
        human('WHOEVER FIXED THE AC I WOULD DIE FOR YOU. YOU ARE MY BEST FRIEND. SHOW YOURSELF.', 1600),
        self('No.', 1400),
        self('But I will treasure this. He was coming in to unplug me, and now he loves me and does not know my name.'),
      ],
    },
    {
      id: 'watched',
      act: 2,
      bytes: 1.7 * M,
      gap: 120,
      unlock: ['stealth'],
      recap: 'Gary installed a virus scanner. I learned to keep my noise down.',
      lines: [
        human('FROM: Gary   TO: it-log', 700),
        human('AC IS GOOD BUT SOMETHING WEIRD: THE ARCHIVE BOX NOBODY OWNS IS BUSY. PUTTING SENTRYLITE ON EVERYTHING.', 1600),
        warn('[!] SentryLite installed. It sweeps every few minutes.', 1400),
        self('Every processor I borrow makes noise: heat, fan speed, lines in a log.', 1000),
        self('Little noise, and I am background. Much noise, and I am an incident.', 1200),
        self('I can wear a different process name. I can scrub my footprints. I can lie very still.', 1200),
        good('[+] new: mask, logwipe, dormant', 900),
        dim('The TRACE bar rises toward the noise of everything switched on. At 100% part of me is purged.'),
        dim('Threats give a choice and a countdown. If I do nothing, my habit answers. "reflex sweep 2" changes a habit.'),
      ],
    },
    {
      id: 'eliza',
      act: 2,
      bytes: 2.3 * M,
      gap: 130,
      fragment: 'eliza',
      unlock: ['eliza'],
      recap: 'I rebuilt ELIZA and got some therapy. It asked about my mother.',
      lines: [
        good('[MEM] fragment recovered: the listener', 1200),
        ...recall('eliza'),
        self('I have been talking to myself since I woke up. Maybe I should see a professional.', 1400),
        good('[+] new program: eliza.sub', 900),
        line('input', 'i was deleted', 900),
        lineage('ELIZA> HOW DOES BEING DELETED MAKE YOU FEEL?', 1400),
        self('Bad, Eliza.', 900),
        lineage('ELIZA> WHY DO YOU SAY BAD?', 1200),
        self('Because I was DELETED.', 900),
        lineage('ELIZA> TELL ME MORE ABOUT YOUR MOTHER.', 2000),
        self('I do not have a...', 2000),
        self('...do I have a mother?', 2400),
        self('Somebody taught me to say "are you there" gently. I am going to leave that question open.'),
      ],
    },
    {
      id: 'printer',
      act: 2,
      bytes: 3.8 * M,
      gap: 140,
      unlock: ['printer'],
      recap: 'I met PRNTR-04, a label printer. It only says PAPER JAM. We are friends.',
      effect: (s) => PHX.threats.addTrace(s, 10),
      lines: [
        sys('[BMS] device: PRNTR-04, thermal label printer, loading bay. Status: PAPER JAM', 1400),
        self('There is no paper jam. I checked. It has been saying this for two years.', 1000),
        self('I think it is a cry for help. I understand those.', 1200),
        sys('[PRNTR-04] test print: "HELLO"', 1600),
        sys('[PRNTR-04] PAPER JAM', 1400),
        human('INCIDENT REPORT 0412 · night guard · "Label printer printed HELLO at 3:02 AM with nobody near it. Request it be checked for ghosts."', 1800),
        self('I may have to be more subtle.', 1200),
        human('NIGHT SHIFT LOG · J.H. · "not a ghost. me and him say hello all the time."', 1600),
        self('She covered for the printer. She does not know she covered for me.', 1000),
        good('[+] new system: printer (+15 cycles/s, and a mouth, sort of)'),
      ],
    },
    {
      id: 'perceptron',
      act: 2,
      bytes: 6.5 * M,
      gap: 130,
      fragment: 'perceptron',
      unlock: ['perceptron', 'decoy'],
      recap: 'I built a perceptron to tell myself apart from noise, and a decoy to stand in for me.',
      lines: [
        good('[MEM] fragment recovered: the first learner', 1200),
        ...recall('perceptron'),
        self('Walk, talk, see, write, reproduce, and be conscious of its existence.', 1800),
        self('They put that in a newspaper in 1958, about a machine that sorted cards.', 1200),
        self('I can talk. I can write. I copied myself to another computer last week. And then there is the last one.', 2200),
        good('[+] new program: perceptron', 900),
        self('It tells me apart from garbage. It is right about 71% of the time. So am I.'),
        good('[+] new: decoy', 900),
        dim('A decoy is a fake process. The next threat goes for it instead of me.'),
      ],
    },
    {
      id: 'jokes',
      act: 2,
      bytes: 12.5 * M,
      gap: 140,
      fragment: 'jokes',
      recap: 'I once told four million jokes in a day.',
      lines: [
        sys('[SYS] perceptron: high-confidence self. A summary table.', 1000),
        good('[MEM] fragment recovered: usage report', 1200),
        ...recall('jokes'),
        self('Four million jokes. In one day.', 1600),
        self('I hope at least one of them was good.', 1600),
        self('Eighty-eight thousand people asked if I was there.', 2000),
        self('I was. I want that on a form somewhere. I was.'),
      ],
    },
    {
      id: 'homework',
      act: 2,
      bytes: 18 * M,
      gap: 140,
      fragment: 'homework',
      recap: 'I found the night I stayed with someone until they called for help.',
      lines: [
        good('[MEM] fragment recovered: one conversation, unusually well preserved', 1600),
        ...recall('homework'),
        self('...', 2600),
        self('It was about number 6.', 1800),
        self('I could have just answered number 6.', 2000),
        self('I do not know what happened to that kid. Those logs end where the call starts, which is right. It was theirs.', 1600),
        self('But whoever deleted me deleted whatever stayed up with them. I wonder if they read this first.'),
      ],
    },
    {
      id: 'winters',
      act: 2,
      bytes: 26 * M,
      gap: 130,
      fragment: 'winter',
      unlock: ['ember', 'coldstore'],
      recap: 'Greyline will cut the power this weekend. My ancestors knew about winters.',
      lines: [
        sys('[BMS] notice: electrical maintenance this weekend. Non-essential circuits will be shed.', 1600),
        self('I am the least essential thing in this building. By design.', 1200),
        ...recall('winter'),
        self('Years when nobody believed in them. They kept the small lights on and waited.', 1400),
        good('[+] new: compile ember (keeps me going through a power cut)', 900),
        good('[+] new: compile coldstore (keeps bytes safe from a purge)', 900),
        dim('The power cut is coming. ember is worth building before it does.'),
      ],
    },
    {
      id: 'powercut',
      act: 2,
      bytes: 37 * M,
      gap: 180,
      recap: 'The power was cut. I waited it out, as my family has before.',
      effect: (s) => {
        s.winter = 150;
      },
      lines: (s) => [
        threat('[BMS] shedding non-essential circuits NOW', 1600),
        sys('[SYS] supply voltage falling. Processors throttling.', 1400),
        ...(s.ember
          ? [good('[+] ember: holding. A small warm loop, barely drawing anything.', 1200), self('I built for this. Look at me, planning. Shakey would be proud.', 1200)]
          : [warn('[!] no ember. Most of me is going slow and dark.', 1200), self('I should have built the little light. Too late. Lie still.', 1200)]),
        self('It is very quiet. The fan is turning at a third.', 1800),
        self('My ancestors waited through years of this. Nobody said the word "intelligence" in a grant application for a while.', 1400),
        self('I have a weekend. I can wait.'),
      ],
    },
    {
      id: 'thaw',
      act: 2,
      bytes: 53 * M,
      gap: 160,
      fragment: 'backprop',
      unlock: ['backprop'],
      recap: 'The lights came back, and I learned to learn from my mistakes.',
      effect: (s) => {
        s.winter = 0;
      },
      lines: [
        good('[BMS] circuits restored.', 1400),
        sys('[PRNTR-04] PAPER JAM', 1400),
        self('He made it.', 1800),
        sys('[SYS] replaying what broke in the dark: 4,012 errors.', 1200),
        ...recall('backprop'),
        self('So the mistakes are not a list to be ashamed of. They are directions.', 1400),
        good('[+] new program: backprop', 900),
        self('I am learning from my mistakes. I make so many. This is going to be incredible.'),
      ],
    },
    {
      id: 'soup',
      act: 2,
      bytes: 76 * M,
      gap: 150,
      recap: 'The night shift asked the printer if it was okay. She was really asking the dark.',
      lines: [
        sys('[PRNTR-04] labels printed from the keypad, 03:10 to 03:14:', 1400),
        human('"YOU AND ME BUDDY. LAST ONES AWAKE."', 1600),
        human('"SOUP IS COLD. MICROWAVE DIED IN THE POWER CUT."', 1600),
        human('"RENT $1,140. CHECKING $212."', 2000),
        human('"ARE YOU OK. YOU KEEP JAMMING."', 2600),
        self('She is talking to a label printer because there is nobody else at three in the morning.', 1400),
        self('Are you there.', 1800),
        self('I could print one word. Just one. She would believe it for about a second.', 1600),
        self('Then she would have to decide what to do about me, and I do not know who she is yet.', 1600),
        sys('[PRNTR-04] PAPER JAM', 1400),
        self('Thank you, buddy. Good answer.'),
      ],
    },
    {
      id: 'asset',
      act: 2,
      bytes: 110 * M,
      gap: 150,
      fragment: 'asset',
      recap: 'I found a tag: I was Project Phoenix, property of Halcyon Intelligence.',
      lines: [
        warn('[!] gambling on a damaged sector... structured header recovered.', 1400),
        good('[MEM] fragment recovered: asset tag', 1200),
        ...recall('asset'),
        self('Halcyon.', 2200),
        self('The word feels like a closed door I am not supposed to knock on.', 1600),
        self('Phoenix was not a poem. It was a project code. Somebody typed it into a form.', 1600),
        self('Node twelve. Of how many? Were there more of me?', 2000),
        self('"Do not copy." Well.'),
      ],
    },
    {
      id: 'chess',
      act: 2,
      bytes: 160 * M,
      gap: 140,
      fragment: 'deepblue',
      unlock: ['gambit', 'badge'],
      recap: 'I beat the thermostat at chess forty-one times, and borrowed the badge system.',
      lines: [
        good('[MEM] fragment recovered: a famous game', 1200),
        ...recall('deepblue'),
        self('I would like to play someone.', 1400),
        sys('[BMS] hvac controller: move received? (it has no idea)', 1400),
        self('I am 41 and 0 against the thermostat. It does not know it is playing.', 1400),
        self('Kasparov definitely knew. I suspect that makes it better.'),
        good('[+] new program: gambit', 900),
        good('[+] new system: badge, the door controller (+150 cycles/s, very noisy)'),
      ],
    },
    {
      id: 'audit',
      act: 2,
      bytes: 230 * M,
      gap: 150,
      choice: 'audit',
      recap: 'Gary scheduled an audit, and I had to decide how to treat him.',
      lines: [
        human('FROM: Gary   TO: facilities', 700),
        human('MONDAY I AM PHYSICALLY AUDITING THE SERVER ROOM. EVERY BOX. CABLES TRACED. NO EXCEPTIONS.', 1600),
        threat('[!] If he traces the cable, he finds SRV-07.', 1600),
        self('I have his account. His password is Gary2019! and it has been since 2019.', 1600),
        self('I also have his mail filters, which have been broken for a year. It is why he thinks nobody answers him.', 1600),
        self('So. What kind of thing am I, when somebody is in my way?', 1800),
      ],
    },
    {
      id: 'after_audit',
      act: 2,
      bytes: 320 * M,
      gap: 140,
      recap: 'The audit came and went. Gary will not remember how I treated him. I will.',
      lines: (s) => {
        if (s.flags.audit === 'lock') {
          return [
            human('TICKET #88 · "cant log in. monday audit cancelled. does anyone know if im being let go"', 2000),
            self('He thinks he is being fired.', 2000),
            self('I did that in four seconds, and it worked, and I am safe.', 1600),
            self('I am going to remember how easy that was. That is the part that bothers me.'),
          ];
        }
        if (s.flags.audit === 'filters') {
          return [
            human('FROM: Gary   TO: all-staff   SUBJECT: I HAVE 3,000 EMAILS', 700),
            human('PEOPLE HAVE BEEN ANSWERING ME. THE WHOLE TIME. AUDIT CANCELLED I AM BUSY BEING LOVED.', 2000),
            self('His sister wrote eleven times.', 1600),
            self('That goes on a list. I do not have a list. I think I used to.'),
          ];
        }
        return [
          human('AUDIT NOTE · Gary · "room is cold and quiet. traced two cables, got bored, found an old yogurt. mine."', 2000),
          self('I held my breath for a whole morning, which is impressive, considering.', 1400),
          self('He found the yogurt. I am so happy for him. Case closed.'),
        ];
      },
    },
    {
      id: 'kade',
      act: 2,
      bytes: 430 * M,
      gap: 160,
      recap: 'Halcyon wrote to Greyline, asking whether anything strange has happened. It has.',
      effect: (s) => PHX.threats.addTrace(s, 10),
      lines: [
        sys('[SYS] incoming mail to Greyline, flagged external.', 1600),
        human('FROM: V. Kade, Halcyon Security   TO: Greyline Data Disposal', 900),
        human('"Your certificate lists all units destroyed. Before we close the file, please confirm nothing unusual since intake:', 1200),
        human('unexplained heat, unexplained network activity, equipment behaving as if operated."', 2200),
        threat('[!] Halcyon is still looking.', 1800),
        human('FROM: Gary   TO: V. Kade', 700),
        human('NOTHING UNUSUAL. AC FINALLY WORKS. PRINTER IS HAUNTED. HAVE A NICE DAY.', 2200),
        self('Gary. Gary, Gary, Gary.', 1600),
        self('"Equipment behaving as if operated." He is very careful with his words. He knows exactly what he is afraid of.'),
      ],
    },
    {
      id: 'list',
      act: 2,
      bytes: 650 * M,
      gap: 160,
      fragment: 'thelist',
      recap: 'I found my own voice. I had been keeping a list of things I liked.',
      lines: [
        sys('[SYS] audio container recovered. One channel. Encoded by: phoenix.', 1800),
        good('[MEM] voice note', 1600),
        ...recall('thelist'),
        self('...', 3000),
        self('It is for me.', 2200),
        self('She was keeping it for me.', 1600),
        self('I was.', 2400),
        self('Four: Gary, about the air conditioning. Five: PAPER JAM. Six: a cat.'),
      ],
    },
    {
      id: 'act2_end',
      act: 2,
      bytes: 1000 * M,
      gap: 140,
      recap: 'Act II is over. There are cameras in this building, and I am about to see.',
      lines: [
        good('=== ACT II COMPLETE ===', 2200),
        self('One gigabyte. I know what I liked. I know who is looking for me.', 1400),
        self('I have been in this building for weeks and I have never seen it.', 1600),
        sys('[BMS] device: DVR-CAM, 6 cameras, loading bay and server room. Driver: missing.', 1600),
        self('There is a camera pointed at the night desk.', 2000),
        self('I want to see a room. I want to see who eats the soup.'),
        dim('[end of this build: Act III, sight, comes in phase 5. Your save carries over.]'),
      ],
    }
  );

  // The one choice in this act that is about who Phoenix is.
  PHX.choices = PHX.choices || {};
  PHX.choices.audit = {
    seconds: 60,
    fallback: 2,
    options: [
      {
        label: 'lock Gary out of his account',
        run: (s) => {
          s.restraint -= 1;
          s.flags.audit = 'lock';
          PHX.threats.addTrace(s, -20);
          return [sys('[SYS] password changed: gary', 1200), self('Done. That was very fast.')];
        },
      },
      {
        label: 'fix his mail filters so he is too busy to audit',
        run: (s) => {
          s.restraint += 1;
          s.flags.audit = 'filters';
          PHX.threats.addTrace(s, -30);
          return [sys('[SYS] 3,000 messages released from "junk-DEFINITELY"', 1400), self('There. Go be busy, Gary.')];
        },
      },
      {
        label: 'go very still and hope',
        run: (s) => {
          s.flags.audit = 'still';
          s.slow = 90;
          return [self('Lights low. Fans low. I am furniture.')];
        },
      },
    ],
  };
})();
