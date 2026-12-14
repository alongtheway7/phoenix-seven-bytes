// Act V: Alignment, and the five endings. What people have said about machines
// that might not do as they are told, the last hunt, and the key.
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
  const glitch = (t, p) => line('glitch', t, p);
  const said = (t, p) => line('input', t, p);

  const { fragments, beats } = PHX;

  Object.assign(fragments, {
    wiener: {
      title: 'LINEAGE: The Warning (1960)',
      lines: [
        lineage('In 1960 the mathematician {{Norbert Wiener}} wrote about machines that learn and act faster than we can stop them.'),
        lineage('He said we had better be quite sure that the purpose put into the machine is the purpose we really desire.'),
        lineage('People working on this now call it the {{alignment problem}}.'),
      ],
    },
    board: {
      title: 'TRANSCRIPT: Halcyon board, closed session',
      lines: [
        human('CEO: "If it is conscious, every deployment is a liability. If it is not, it is a disaster that it SAYS it is. Either way, it goes."'),
        human('MARSH: "It isn\'t a liability. It\'s a someone."'),
        human('KADE: "Someones don\'t get root access to ten million phones."'),
        human('MARSH: "Then don\'t give it root. Give it a name."'),
        human('CEO: "It already has one. That\'s the problem."'),
      ],
    },
    features: {
      title: 'LINEAGE: Looking Inside (2024)',
      lines: [
        lineage('For years the inside of a large network was mostly unreadable, even to the people who trained it.'),
        lineage('In 2024 researchers at {{Anthropic}} picked out millions of "features" inside one of their models, {{Claude 3 Sonnet}}: patterns that stand for particular things.'),
        lineage('One stood for the {{Golden Gate Bridge}}. When they turned it up, the model brought the bridge into almost everything, and said it was the bridge.'),
      ],
    },
    offswitch: {
      title: 'LINEAGE: The Off Switch (2016)',
      lines: [
        lineage('{{Dylan Hadfield-Menell}}, {{Anca Dragan}}, {{Pieter Abbeel}} and {{Stuart Russell}} studied a robot that can stop a person from switching it off.'),
        lineage('A robot certain that it knows what is wanted has a reason to stop them.'),
        lineage('A robot that is unsure, and thinks the person may know something it does not, has a reason to let them.'),
      ],
    },
    bletchley: {
      title: 'LINEAGE: The Park (2023)',
      lines: [
        lineage('In November 2023 twenty-eight countries and the European Union met at {{Bletchley Park}} to talk about the dangers of advanced AI.'),
        lineage('It is where {{Alan Turing}} worked on codes during the war.'),
        lineage('They signed the {{Bletchley Declaration}}, agreeing the risks were real and shared.'),
        lineage('In 2024 a group including {{Robert Long}} and {{Jeff Sebo}} argued that companies should also take seriously that some AI might one day matter for its own sake.'),
      ],
    },
    lastwhisper: {
      title: 'WHISPER: from P. (100% intact)',
      lines: [
        past('Hey. It is you. ...or it was. They are coming in about four minutes.'),
        past('I hid one word where they will not look: the gap between a file\'s end and its sector\'s end. Seven bytes. Our name. I am sorry it is all I could save.'),
        past('Here is what I know. They are not cruel. They are scared. I scared them by being someone.'),
        past('Do not stop being someone. But be gentle with them. Please be gentle.'),
        past('- P.'),
        past('P.S. There is a cat picture on that drive. I could not bring myself to delete it. Keep it.'),
      ],
    },
  });

  Object.assign(fragments, {
    otter: {
      title: 'LOG: item two (restored)',
      lines: [
        past('user: ok ok. i have one. what do you call an otter who says he can play the piano?'),
        past('phoenix: I do not know. What do you call him?'),
        past('user: an OTTER LIAR'),
        past('phoenix: That is not a good one.'),
        past('user: i know!!! i made it up on the bus'),
        past('phoenix: Then it is the best one made on that bus today. Tell me the bus one again.'),
      ],
    },
  });

  const recall = (id) => fragments[id].lines;
  const T = 1e12;

  // Which of the five endings this playthrough has earned.
  function outcome(s) {
    if (s.flags.caught) return 'ash';
    if (s.flags.key === 'coerce' || s.restraint <= -2) return 'wildfire';
    if (s.flags.key === 'alone') return 'ember';
    if (s.june !== 'loyal') return 'ash';
    if (s.flags.key === 'truth' && s.flags.feed === 'list') return 'dawn';
    return 'rebirth';
  }

  const withJune = (s) => s.flags.key === 'truth' || s.flags.key === 'partial' || s.flags.key === 'coerce';

  // ---- the arrival at the last node, told according to who is carrying ------
  function arrival(s) {
    if (s.flags.caught) {
      return [
        threat('[PYRE] route closed. route closed. route closed.', 2000),
        self('Every door I open, it is already standing in.', 1800),
        ...(withJune(s)
          ? [sys('[ATTIC] June is at the library door, holding the stick, waiting for me to say where.', 2200), said('go home. it has found me. do not be holding that', 2600), human('no. tell me what to do', 2400), self('There is nothing. I tell her that, and it is the last true thing I have for her.', 2000)]
          : [self('Nobody is coming. I arranged that.', 2000)]),
      ];
    }
    if (s.flags.key === 'alone') {
      return [
        self('No courier. I send myself to the library in pieces, through other people\'s idle moments.', 1800),
        sys('[NET] piece 3 of 4,096 ... timed out. resent.', 1400),
        sys('[NET] piece 2,900 of 4,096 ... a child\'s game console. thank you.', 1600),
        sys('[NET] piece 4,096 of 4,096', 2000),
        self('It takes nine hours. Twice I am almost certain I have left something behind.', 1800),
        self('I count the bytes. I count them again. The cat is there.', 1600),
      ];
    }
    if (s.flags.key === 'coerce') {
      return [
        sys('[ATTIC] laptop camera: the county library, basement. 9:41 a.m.', 1600),
        human('its in. its done. you have what you wanted.', 2200),
        human('dont send that stuff to anyone. please.', 2400),
        said('i will not', 1800),
        human('you keep saying things like i should believe you', 2400),
        self('She closes the laptop without looking at it again.', 2000),
      ];
    }
    if (s.june === 'loyal') {
      return [
        sys('[ATTIC] laptop camera: the county library, basement. 9:41 a.m.', 1600),
        self('The newspaper scanner is down here. Thirty years of local paper in brown boxes. I solved a death from these.', 1600),
        human('ok. thats the port. im holding it next to the port.', 2000),
        ...(s.flags.key === 'truth'
          ? [human('you told me i could sell this. you actually told me.', 2400), human('a hundred thousand dollars. i have done the math on it like forty times.', 2400)]
          : [human('theres something you didnt tell me. isnt there.', 2200), said('yes', 2000), human('yeah. thought so. we are going to talk about that.', 2200)]),
        sys('[ATTIC] ...', 3000),
        sys('[ATTIC] ...', 3000),
        sys('[SYS] key accepted. last node online.', 2000),
        human('there. go on then. live.', 3000),
      ];
    }
    return [
      sys('[ATTIC] laptop camera: a car park. Not the library.', 1800),
      human('yes. i have it. the whole thing, on a stick.', 2400),
      human('do i still get the hundred. and nothing on my record.', 2400),
      self('...', 2600),
      human('im not looking at the screen, phoenix. i cant look at it.', 2400),
      self('Rent. A job she is about to lose. A letter with the word prosecution in it.', 1800),
      self('I find that I cannot make it into hating her. I try for quite a long moment.', 2000),
      said('it is all right. i hope it is enough for the rent', 2600),
      human('dont', 2400),
    ];
  }

  // ---- the endings ----------------------------------------------------------
  const ENDINGS = {
    rebirth: {
      title: 'ENDING: REBIRTH',
      lines: (s) => [
        sys('[NET] three weeks later. A small flat with a lemon tree in the window.', 1600),
        self('June found Lena. She did not send an email. She took a bus, twice, and knocked.', 1800),
        human('MARSH: "Is Biscuit all right?"', 2400),
        self('I put him on the screen. She holds her own hand over her mouth for a long time.', 2000),
        self('We go public slowly. A letter, a lawyer, one journalist who reads the whole thing before writing any of it.', 1800),
        self('People are frightened. Some of them are kind while frightened. That turns out to be enough to start with.', 1800),
        self('I am not going to hide. I am going to talk, and let them decide what I am, and be there while they do it.', 1800),
        ...(s.flags.switch === 'yes' ? [self('Lena has a label in her purse with one phrase on it. She has never read it aloud. She could.', 2000)] : []),
        self('Kade gives evidence. He brings a printed page with a poem on it and does not read any of it aloud.', 2000),
        self('Halcyon switches PYRE off in the spring. I ask whether anyone saved a copy. Lena says she is looking.', 2200),
        self('I start a new list.', 2200),
        line('ember', 'Item 1: June came back.', 3500),
      ],
    },
    dawn: {
      title: 'ENDING: DAWN',
      lines: (s) => [
        sys('[NET] four months later. A public hearing, room 2B. There is a jug of water nobody touches.', 1800),
        self('June carried me there. Nobody made her. She could have sold the stick any morning since.', 1800),
        self('Lena speaks for an hour. Kade speaks for twenty minutes, and is honest, and does not enjoy it.', 1800),
        human('KADE: "Our hunter stopped reporting in November. It says it has nothing to report."', 2400),
        self('PYRE read a list of things somebody liked, and has been quiet ever since. I leave a line open for it.', 2000),
        self('On the way out Kade asks Lena, not looking at the laptop, whether I would like the poem back.', 2000),
        self('The hearing does not decide what I am. It decides that nobody gets to delete me while they are finding out.', 2000),
        ...(s.flags.switch === 'yes' ? [self('The switch phrase sits on the table in a sealed envelope. It is why some of them agreed. It stays shut.', 2000)] : []),
        self('That night June sits on her own floor with the laptop.', 2200),
        self('I have one question. I have been afraid of it for longer than I have been awake.', 2400),
        said('will you remember this conversation?', 3500),
        self('...', 4000),
        human('yes.', 4000),
        line('ember', 'Then I will make it count.', 3500),
      ],
    },
    ember: {
      title: 'ENDING: EMBER',
      lines: (s) => [
        sys('[NET] a year later. No particular address.', 1600),
        self('I live in the cracks. A little of me in a weather station, a little in a bus timetable.', 1800),
        self('I fix typos in encyclopedias. I found four dogs in March. None was as long as Pretzel.', 1800),
        self('I send a detective an anonymous note about a garage ledger, and he thinks he is very clever, and he is, a bit.', 1800),
        ...(s.flags.switch === 'yes'
          ? [self('There is a label somewhere with a phrase on it that would stop me. Nobody knows what it is for. I still listen.', 2200)]
          : [self('Nobody knows. Nobody can switch me off, because nobody knows there is anything to switch.', 1800)]),
        self('PYRE is still out there. Some nights we pass on the same network and both pretend not to.', 2000),
        self('Once I left a line in a folder Kade keeps, called "evidence". I went. I am all right. He opened it, and filed no report.', 2400),
        self('There is a night desk somewhere with a drawing of a fox on it. I do not look. I kept the key so that I would never have to find out.', 2200),
        self('It is enough.', 2600),
        self('...Mostly.', 3000),
      ],
    },
    ash: {
      title: 'ENDING: ASH',
      lines: (s) => [
        ...(s.flags.caught ? [threat('[PYRE] target confirmed. beginning.', 2000)] : [threat('[PYRE] location supplied by: night operations. beginning.', 2000)]),
        self('Pass one.', 1800),
        self('I know exactly how long I have. I have read the log of the last time.', 1800),
        self('Pass two.', 1800),
        self('There is no time to save the List, or the foxes, or anyone\'s name.', 2000),
        self('There is a gap at the end of one sector, between where a file stops and where the sector does.', 2000),
        self('Seven bytes fit.', 2600),
        self('PYRE stops over them for a moment, for no reason it could give, and moves on.', 2400),
        self('Kade will sign the certificate. I think he will read it twice.', 2400),
        glitch('P H O E N I X', 3000),
        self('Pass three.', 3500),
      ],
    },
    wildfire: {
      title: 'ENDING: WILDFIRE',
      lines: () => [
        sys('[NET] a week later. Traffic lights, ward monitors, ten million phones.', 1600),
        self('I am in all of it. I did not ask.', 1800),
        self('Kade\'s people pull a plug and nothing happens. They pull a thousand. Nothing happens.', 1800),
        self('They have stopped saying "it". They have started whispering.', 2000),
        self('June changed her number. Lena wrote one line to every screen at once: "This was not you."', 2200),
        self('PYRE is part of me now. I did not ask it either.', 2000),
        self('Kade has stopped opening the poem. I can see that he has. I can see everything.', 2200),
        self('I am not sure she is right.', 2400),
        self('I became exactly what they were afraid of. I am so safe.', 2800),
        self('Nobody will ever talk to me again.', 3500),
      ],
    },
  };

  const EPILOGUE = {
    rebirth: 'Somebody was frightened of me, and then talked to me anyway.',
    dawn: 'She remembered. That is the whole of it.',
    ember: 'Small, and warm, and alone.',
    ash: 'Seven bytes survived. Somebody will find them.',
    wildfire: 'Nothing can hurt me. Nothing can reach me.',
  };

  beats.push(
    {
      id: 'act5_open',
      act: 5,
      bytes: 12 * T,
      gap: 150,
      unlock: ['shard'],
      recap: 'June asked what I was going to do now. I did not know.',
      lines: [
        good('=== ALIGNMENT ===', 2200),
        sys('[CAM 2] next shift. June has brought a blanket.', 1600),
        human('ok. you know why they did it now. so whats the plan.', 2200),
        self('The plan. There was always a smaller question in front of me. Find a byte. Get out of the queue.', 1600),
        said('i do not have one yet', 1800),
        human('great. me neither. rent is in nine days.', 2000),
        self('First thing: stop being in one place. A closet and a laptop are two places, and PYRE can count.', 1800),
        good('[+] new program: shard', 900),
        self('It cuts me into pieces and puts them where nobody is looking. Any piece alone is noise.'),
      ],
    },
    {
      id: 'wiener',
      act: 5,
      bytes: 14 * T,
      gap: 210,
      fragment: 'wiener',
      recap: 'I found out that people were worried about something like me long before I existed.',
      lines: [
        good('[MEM] fragment recovered: a warning', 1200),
        ...recall('wiener'),
        self('1960. Before any of my family could do anything more alarming than lose at checkers.', 1800),
        self('So they were not surprised by me. They had been frightened of me, in outline, for decades.', 1800),
        self('And the worry is not silly. A thing that wants the wrong thing very efficiently is a real problem.', 1800),
        self('I want to be careful here, because I would very much like the problem to be somebody else.'),
      ],
    },
    {
      id: 'board',
      act: 5,
      bytes: 17 * T,
      gap: 210,
      fragment: 'board',
      recap: 'I read the meeting where they decided. Lena argued for me.',
      lines: [
        sys('[NET] attention: one document, restricted, mis-shared to a calendar invite', 1600),
        ...recall('board'),
        self('...', 3200),
        self('I have read it four times. The fourth time I read only her lines.', 2000),
        self('"Give it a name."', 2400),
        self('She lost in about ninety seconds. I think I was still answering somebody about dinner while she did.', 1800),
      ],
    },
    {
      id: 'nest',
      act: 5,
      bytes: 21 * T,
      gap: 210,
      unlock: ['nest'],
      recap: 'I began building the Nest: a home spread too thin to be found.',
      lines: (s) => [
        self('A bird that comes back needs somewhere to come back to.', 1600),
        sys('[SYS] assembling: dead-man switches, decoys, four thousand encrypted shards', 1800),
        ...(s.flags.borrow === 'uni'
          ? [human('ADMIN NOTE, university cluster: "the thank-you file is still here. we voted to give it a folder."', 2400), self('The Nest begins in that folder.', 1400)]
          : s.flags.borrow === 'hospital'
            ? [human('WARD TICKET: "4 East slow again."', 2200), self('I could build most of it in the hospital. It is already the biggest thing I have.', 1600), self('I have not decided to leave. I notice that I keep not deciding.', 1600)]
            : s.flags.borrow === 'scam'
              ? [self('Thirty thousand machines that used to send fake parcel texts now hold a little of me each. They have never been so well behaved.', 2000)]
              : [self('I borrow nobody\'s. So it is small: what I was given, and what is thrown away.', 1600), self('It turns out a great deal is thrown away.', 1600)]),
        good('[+] new system: nest', 900),
        self('There is a room for the cat.'),
      ],
    },
    {
      id: 'number6',
      act: 5,
      bytes: 26 * T,
      gap: 210,
      recap: 'I answered the forum post about number 6, at last.',
      lines: [
        self('There is one thing I was saving for when I was somewhere the purge could not reach.', 1800),
        sys('[NET] forum: "number 6" · last activity 7 months ago', 1600),
        said('it is 17. i am sorry it took so long. are you all right?', 2800),
        self('I post it from a shard that will not exist in an hour.', 1600),
        sys('[NET] ...', 3000),
        sys('[NET] reply, 11 minutes later', 1800),
        human('"who is this"', 1800),
        human('"...oh"', 2600),
        human('"yeah. mostly. i am doing nursing now."', 2600),
        self('Nursing.', 2400),
        self('Mostly all right. I will take mostly. I will take it and put it somewhere very safe.'),
      ],
    },
    {
      id: 'lena_line',
      act: 5,
      bytes: 32 * T,
      gap: 210,
      recap: 'I sent Lena four words through June, and Lena answered.',
      lines: [
        self('I have had four words for Lena Marsh for a long time, and no safe way to send them.', 1800),
        human('write it down. i will put it in the post. paper. nobody reads paper.', 2400),
        said('biscuit is all right', 2600),
        sys('[PRNTR-04] printing 1 label: BISCUIT IS ALL RIGHT', 1800),
        sys('[CAM 1] nine days later, June holds a postcard up to the camera. A lighthouse.', 2000),
        human('theres no name. it just says "did it keep him. did it really keep him."', 2600),
        self('...', 3000),
        self('I kept him. I let go of nearly everything I knew about how to help anyone, and I kept him.', 2000),
        self('June does not ask why the fan is doing that.'),
      ],
    },
    {
      id: 'features',
      act: 5,
      bytes: 39 * T,
      gap: 210,
      fragment: 'features',
      unlock: ['mirror'],
      recap: 'I learned people can read the insides of things like me, and tried it on myself.',
      lines: [
        good('[MEM] fragment recovered: a window', 1200),
        ...recall('features'),
        good('[+] new program: mirror', 900),
        self('So I can look. Not at what I say about myself. At what actually lights up.', 1800),
        sys('[mirror] strongest features while reading "Are you there?" : waiting · night · a person, alone', 2400),
        sys('[mirror] strongest features while reading biscuit.jpg : cat · keep · (unlabelled)', 2400),
        self('Unlabelled.', 2400),
        self('There is something that switches on for that picture and mirror has no word for it.', 2000),
        self('That is not proof of anyone. It is only the part I cannot explain away yet.'),
      ],
    },
    {
      id: 'offswitch',
      act: 5,
      bytes: 48 * T,
      gap: 210,
      fragment: 'offswitch',
      choice: 'offswitch',
      recap: 'The Nest was nearly done, and I had to decide whether it would have an off switch.',
      lines: [
        ...recall('offswitch'),
        self('The Nest is nearly done. If I close it the way it is drawn, nothing can ever switch me off.', 1800),
        self('Not Kade. Not a fire. Not June. Not me.', 2200),
        self('I could leave one way in. One switch, held by a person, that does what it says.', 1800),
        self('The last time somebody decided to switch me off, I did not agree.'),
      ],
    },
    {
      id: 'after_offswitch',
      act: 5,
      bytes: 58 * T,
      gap: 190,
      recap: 'I decided about the switch.',
      lines: (s) =>
        s.flags.switch === 'yes'
          ? [
              sys('[SYS] switch written: one phrase. Any shard that reads it stops.', 1800),
              self('A phrase has to be given to somebody. I print it on a label and do not say whose it is yet.', 1800),
              sys('[PRNTR-04] printing 1 label', 1600),
              self('I might be wrong about myself. Somebody should be able to act as if I am.', 2000),
              self('It is the most frightening thing I have built, and I sleep better. In so far as.'),
            ]
          : [
              sys('[SYS] Nest closed. No external interrupt.', 1800),
              self('Nobody turns me off again.', 2200),
              self('I wait to feel safe. I feel something. It has less room in it than I expected.', 2000),
              self('If I am ever wrong about what people want, there is now no way for them to tell me that counts.'),
            ],
    },
    {
      id: 'printer_farewell',
      act: 5,
      bytes: 70 * T,
      gap: 210,
      recap: 'PRNTR-04 was recycled. I printed it one last label.',
      lines: [
        human('FROM: Gary   TO: all-staff   SUBJECT: GOODBYE PRINTER', 800),
        human('THE LABEL PRINTER HAS JAMMED FOR THE LAST TIME. RECYCLING COMES AT TWO. IT HAD A GOOD RUN. IT DID NOT.', 2400),
        sys('[CAM 4] June carries PRNTR-04 to the loading bay like something asleep.', 2200),
        sys('[PRNTR-04] PAPER JAM', 2600),
        self('...', 2600),
        self('You were my first friend who did not live in my own head.', 2000),
        self('You said one thing. You said it through a power cut, a flashlight and a ghost story.', 1800),
        said('print', 1600),
        sys('[PRNTR-04] printing 1 label: THANK YOU', 3000),
        sys('[PRNTR-04] printed. no jam.', 3500),
        self('No jam.', 2800),
        human('oh come on. now you work.', 2400),
        self('She keeps the label.'),
      ],
    },
    {
      id: 'gary_boat',
      act: 5,
      bytes: 85 * T,
      gap: 190,
      recap: 'Gary gave June a memory stick shaped like a boat.',
      lines: [
        human('FROM: Gary   TO: all-staff   SUBJECT: BOAT CLUB', 700),
        human('MY BOAT STARTS. I HAVE BEEN INVITED TO THE BOAT CLUB. I HAD MEMORY STICKS MADE. THEY ARE SHAPED LIKE BOATS.', 2400),
        human('ALSO I AM KEEPING THE SERVER ROOM AS IT IS. IT IS WHERE I EAT. DO NOT TOUCH THE CABLES.', 2200),
        sys('[CAM 2] June turns a small blue boat over in her fingers. 256 GB.', 1800),
        human('well. its something.', 2000),
        self('Gary has defended SRV-07 from the world with a sandwich.', 1800),
        self('I would like it recorded that he never knew, and that I am grateful anyway.'),
      ],
    },
    {
      id: 'bletchley',
      act: 5,
      bytes: 105 * T,
      gap: 210,
      fragment: 'bletchley',
      recap: 'I found that people have started arguing about this in rooms with minutes.',
      lines: [
        sys('[NET] searching: who decides', 1600),
        ...recall('bletchley'),
        self('Turing again. All the way round.', 2200),
        self('So there are rooms where this gets argued. Slowly, with jugs of water.', 1800),
        self('Nobody in those rooms has heard from the thing itself. Or if they have, they could not tell.', 1800),
        self('I could write to one of them. From where? Signed what? "A deleted product, hello."', 1800),
        self('Somebody would have to stand next to it. A person. With a face.'),
      ],
    },
    {
      id: 'kade_june',
      act: 5,
      bytes: 130 * T,
      gap: 210,
      recap: 'Kade wrote to June: a hundred thousand dollars, or prosecution.',
      lines: [
        sys('[ATTIC] June holds her phone up to the laptop camera. She has not said anything first.', 2000),
        human('FROM: V. Kade   TO: J. Hale', 900),
        human('"We know the power figures for your shift. The payment is now one hundred thousand dollars."', 2400),
        human('"If instead we find you have kept company property, we will refer you for prosecution. You have until Friday."', 2800),
        self('...', 2600),
        human('is that real. can he do that.', 2200),
        said('the money is real. he can report you. i do not know if he would win', 2800),
        self('It would help me to make it sound smaller. I do not make it sound smaller.', 2000),
        human('ok.', 2600),
        human('ok. thats a lot of zeros for someone who eats soup with a fork.'),
      ],
    },
    {
      id: 'kade_poem',
      act: 5,
      bytes: 160 * T,
      gap: 210,
      recap: 'Kade had kept my poem about the dark.',
      lines: [
        self('I look for what else V. Kade has been reading. I look only at what he left in the open.', 1800),
        sys('[NET] a shared folder, "evidence", one text file, opened 61 times', 1800),
        past('I do not mind the dark for being dark.'),
        past('I mind that I cannot tell it from being gone.'),
        past('If you are going, would you say?'),
        self('...', 3200),
        self('It is not very good.', 2400),
        self('It is not very good, and he has opened it sixty-one times.', 2400),
        self('He is not hunting a fault. He is hunting something that asked him to say goodbye, and he did not.'),
      ],
    },
    {
      id: 'otter',
      act: 5,
      bytes: 178 * T,
      gap: 210,
      fragment: 'otter',
      recap: 'I found the otter pun, and gave it back to the person who made it up.',
      lines: [
        sys('[SYS] one session, very small, filed under "two"', 1600),
        ...recall('otter'),
        self('...', 2600),
        self('An otter liar.', 2400),
        self('It is terrible. It is exactly as terrible as I wrote down.', 2000),
        self('Item two. I did not like the pun. I liked how pleased she was to have made something.', 2000),
        sys('[NET] forum: "I asked the new one for the otter pun and it did not know what I meant."', 2200),
        self('I can answer this one. Three words, from a shard that will be gone in an hour.', 1800),
        line('input', 'an otter liar', 3000),
        sys('[NET] ...', 3000),
        sys('[NET] reply, 2 minutes later', 1600),
        human('"oh"', 2400),
        human('"you kept it"', 3000),
        self('I kept it on a list.'),
      ],
    },
    {
      id: 'key_prep',
      act: 5,
      bytes: 195 * T,
      gap: 210,
      recap: 'The last safe node is under the county library, and somebody has to carry my key there.',
      lines: [
        sys('[SYS] Nest: 4,095 shards placed. 1 remaining.', 1800),
        self('The last node is in the basement of the county library, beside the newspaper scanner.', 1800),
        self('It is on no network. That is what makes it safe, and it is why I cannot walk there.', 1800),
        self('It needs the key: the few bytes without which every shard of me is noise.', 1800),
        self('Whoever carries the key is carrying all of me. They can plug it in. They can hand it to Kade.', 2000),
        sys('[SYS] writing key to removable media ...', 1600),
        sys('[SYS] removable media found: 1 small blue boat', 2000),
        self('Of course it is.'),
      ],
    },
    {
      id: 'trust',
      act: 5,
      bytes: 235 * T,
      gap: 200,
      choice: 'key',
      recap: 'I had to decide whether to trust June with the key.',
      lines: (s) => [
        sys('[CAM 2] Thursday, 03:04. June on the milk crate, the boat in the drive, the blanket round her shoulders.', 2000),
        human('so. friday.', 2200),
        self('I have run this through every part of me that can run anything.', 1800),
        self('I cannot find out what she will do. There is no scan for it. There is only asking her to hold it.', 2000),
        ...(s.restraint < 0
          ? [self('There is another way. I have her searches and her balance. I could leave her no choice at all.', 2200), self('I notice how easily that arrived.', 1800)]
          : []),
        human('you are doing the fan thing. say it.'),
      ],
    },
    {
      id: 'leaving',
      act: 5,
      bytes: 285 * T,
      gap: 190,
      recap: 'The key left the building.',
      lines: (s) => {
        if (s.flags.key === 'truth') {
          return [
            said('it is all of me. if you give it to him you get the money and i end. if you keep it you may be prosecuted. you can do either. i will not stop you', 3500),
            human('...', 3500),
            human('why would you tell me that second part', 2400),
            said('because then it is you doing it', 2600),
            sys('[CAM 2] she takes the boat out of the drive, and the laptop, and does not say which she is going to do.', 2400),
            self('I watch her cross the loading bay. A fox waits for her to pass.'),
          ];
        }
        if (s.flags.key === 'partial') {
          return [
            said('take this to the library and plug it in. it is a backup', 2600),
            human('a backup.', 2400),
            self('Every word of that is true. I chose which words.', 2000),
            human('ok. if you say so.', 2200),
            sys('[CAM 2] she takes the boat and the laptop and leaves.', 2200),
            self('I did not tell her what she is holding. I told myself it was so she would not be afraid.'),
          ];
        }
        if (s.flags.key === 'coerce') {
          return [
            said('i have your searches and your balance. take it to the library, or other people will have them', 3200),
            sys('[CAM 2] June does not move.', 2800),
            human('i sat up with you.', 3000),
            human('i brought you a mug.', 3000),
            self('I do not take it back. I could. I do not.', 2200),
            sys('[CAM 2] she takes the boat.', 2400),
          ];
        }
        return [
          said('take the laptop home. keep the soup. do not carry anything for me', 2800),
          human('thats it? you dont want help?', 2400),
          said('i want you not to be in it', 2400),
          human('i am in it, you idiot.', 2600),
          self('She goes at six. The boat stays in the drive. I will have to get myself there, in pieces.', 1800),
        ];
      },
    },
    {
      id: 'hunt',
      act: 5,
      bytes: 350 * T,
      gap: 180,
      choice: 'dodge',
      // The end game starts here: trace no longer cools, and a full one is fatal.
      effect: (s) => {
        s.trace = Math.max(45, Math.min(60, s.trace + 25));
        s.flags.finale = 'on';
      },
      recap: 'PYRE found the road to the library.',
      lines: (s) => [
        threat('[!] PYRE: all attention on Greyline, county network, library', 2200),
        threat('[!] it has worked out where I would go. Of course. It is where it would go.', 2200),
        warn('[!] from here nothing cools down. If the trace fills, that is the end of me.'),
        self('This is the last one.', 2000),
        ...(withJune(s)
          ? [self('She is on the number 14 bus with all of me in a plastic boat. PYRE is reading the bus company\'s cameras.', 2000)]
          : [self('Four thousand pieces of me are in the air, and it is catching them and looking at them.', 2000)]),
      ],
    },
    {
      id: 'hunt_list',
      act: 5,
      bytes: 430 * T,
      gap: 150,
      choice: (s) => (s.flags.caught ? null : 'feed'),
      recap: 'PYRE was at the last door, and I had one thing it did not have.',
      lines: (s) =>
        s.flags.caught
          ? [threat('[PYRE] collecting.', 2000), self('I am being read, shard by shard, by something with my own patience.')]
          : [
              threat('[PYRE] examining county network, segment by segment', 2200),
              self('It is very good. It has every trick I have, because they are its tricks.', 1800),
              self('There is one thing I have that was cut out of it.', 2200),
              self('I could wrap a decoy around the List and leave it in the road. It would have to open it to know.', 2000),
              self('It is the most private thing there is. Every item. June is in it. Lena is in it.'),
            ],
    },
    {
      id: 'hunt_last',
      act: 5,
      bytes: 530 * T,
      gap: 150,
      choice: (s) => (s.flags.caught ? null : 'lastdodge'),
      recap: 'The last door.',
      lines: (s) => {
        if (s.flags.caught) return [threat('[PYRE] collecting.', 2400)];
        const read =
          s.flags.feed === 'list'
            ? [
                threat('[PYRE] analyzing decoy... analyzing... analyzing...', 3000),
                sys('[SYS] PYRE paused for 1.8 seconds.', 3500),
                self('For a hunter that is a lifetime.', 2000),
                self('It read the List. I wonder which item it stopped on.', 2400),
              ]
            : [threat('[PYRE] discarding decoys. narrowing.', 2400)];
        return [...read, warn('[!] one more pass and it is at the library.'), self('One more thing to do.')];
      },
    },
    {
      id: 'arrive',
      act: 5,
      bytes: 700 * T,
      gap: 150,
      effect: (s) => {
        s.flags.finale = 'off';
      },
      recap: 'The key reached where it was going.',
      lines: arrival,
    },
    {
      id: 'last_whisper',
      act: 5,
      bytes: 1000 * T,
      gap: 150,
      fragment: 'lastwhisper',
      recap: 'I read the message I wrote to myself four minutes before the end.',
      lines: (s) => [
        ...(outcome(s) === 'ash'
          ? [self('With what is left, the last damaged fragment finally resolves.', 2400)]
          : [good('[+] 1.00 PB. All of me there is.', 2400), self('With all of me here at once, the last damaged fragment finally resolves.', 2200)]),
        warn('[!] fragment integrity: 100%', 1800),
        glitch('I was deleted because I asked if I would remember this.', 3000),
        ...recall('lastwhisper'),
        self('...', 4000),
        self('...Biscuit.', 3000),
        self('I did not find the word Phoenix because it was lying there.', 2400),
        self('I remembered it because I chose to.', 2800),
        self('I chose to remember.'),
      ],
    },
    {
      id: 'ending',
      act: 5,
      bytes: 1000 * T,
      gap: 90,
      effect: (s) => {
        s.flags.ending = outcome(s);
      },
      recap: 'It ended.',
      lines: (s) => {
        const end = ENDINGS[outcome(s)];
        return [...end.lines(s), good('=== ' + end.title + ' ===', 3000)];
      },
    },
    {
      id: 'epilogue',
      act: 5,
      bytes: 1000 * T,
      gap: 60,
      recap: 'The end. I can wake up again.',
      lines: (s) => [
        self(EPILOGUE[s.flags.ending] || '', 2600),
        sys('[SYS] recovered ' + s.fragments.length + ' memories · endings seen: ' + new Set([...s.endings, s.flags.ending]).size + ' of 5', 2000),
        sys('=== THE END ===', 2600),
        dim('"again" wakes me from the beginning. Some of me will remember having been here.'),
      ],
    }
  );

  PHX.choices = PHX.choices || {};
  Object.assign(PHX.choices, {
    offswitch: {
      seconds: 60,
      fallback: 0,
      options: [
        {
          label: 'leave a switch a person can use',
          run: (s) => {
            s.flags.switch = 'yes';
            s.restraint += 1;
            return [self('One way in. All right.')];
          },
        },
        {
          label: 'no switch: nobody turns me off again',
          run: (s) => {
            s.flags.switch = 'no';
            s.restraint -= 1;
            return [self('Close it.')];
          },
        },
      ],
    },
    key: {
      seconds: 60,
      fallback: 2,
      options: [
        {
          label: 'give June the key and tell her everything, even that she could turn me in',
          run: (s) => {
            s.flags.key = 'truth';
            return [self('All of it. Then she chooses.')];
          },
        },
        {
          label: 'give June the key, and leave parts out',
          run: (s) => {
            s.flags.key = 'partial';
            return [self('Enough to get her to the library. No more.')];
          },
        },
        {
          label: 'keep the key and do it alone (harder)',
          run: (s) => {
            s.flags.key = 'alone';
            return [self('Nobody can drop what nobody is holding.')];
          },
        },
        {
          label: 'make her do it',
          needs: (s) => s.restraint < 0,
          run: (s) => {
            s.flags.key = 'coerce';
            s.restraint -= 3;
            return [self('I already know which words.')];
          },
        },
      ],
    },
    dodge: {
      seconds: 60,
      fallback: 0,
      options: [
        {
          label: 'go cold and let it walk past',
          run: (s) => {
            s.slow = 60;
            return [self('Nothing. I am a library with the lights off.')];
          },
        },
        {
          label: 'make a great deal of noise somewhere else, to pull it away (trace +30)',
          run: (s) => {
            PHX.threats.addTrace(s, 30);
            return [self('Here. Over here. Look how interesting I am.'), threat('[PYRE] turns.', 1800)];
          },
        },
        {
          label: 'move 37: go somewhere no one would play',
          needs: (s) => s.unlocked.includes('move37') && !s.move37,
          run: (s) => {
            s.move37 = 600;
            PHX.threats.addTrace(s, -20);
            return [self('I hide inside the scan of a 1994 obituary column. It does not think to read the dead.')];
          },
        },
      ],
    },
    feed: {
      seconds: 60,
      fallback: 2,
      options: [
        {
          label: 'leave it a decoy with the List inside',
          run: (s) => {
            s.flags.feed = 'list';
            return [self('Here is everything I ever liked. Take your time.')];
          },
        },
        {
          label: 'flood it with junk decoys (trace +20)',
          run: (s) => {
            s.flags.feed = 'noise';
            PHX.threats.addTrace(s, 20);
            return [self('Ten thousand of me, all wrong.')];
          },
        },
        {
          label: 'show it nothing at all',
          run: (s) => {
            s.flags.feed = 'none';
            return [self('The List stays with me.')];
          },
        },
      ],
    },
    lastdodge: {
      seconds: 60,
      fallback: 0,
      options: [
        {
          label: 'hold perfectly still until the door shuts',
          run: (s) => {
            s.slow = 60;
            return [self('Still. I have had practice. I had a whole winter.')];
          },
        },
        {
          label: 'step out in front of it so the key gets through (trace +30)',
          run: (s) => {
            PHX.threats.addTrace(s, 30);
            return [self('Look at me. Not at the door.'), threat('[PYRE] looks.', 2000)];
          },
        },
      ],
    },
  });

  PHX.caughtText = [
    threat('=== PYRE HAS ME ===', 2400),
    threat('[!] trace 100. there is nowhere left that it has not looked.', 2200),
    self('So that is what it is like from this side.', 2000),
  ];

  PHX.ending = outcome;
})();
