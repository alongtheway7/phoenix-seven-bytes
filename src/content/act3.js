// Act III: Sight. The cameras, Greyline's office network, and June.
// History runs from AlexNet (2012) to AlphaGo (2016).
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
  // Camera pictures: still typed, but briskly, a row at a time.
  const art = (t) => ({ type: 'dim', text: t, fast: true, pause: 60 });

  const { fragments, beats } = PHX;

  Object.assign(fragments, {
    alexnet: {
      title: 'LINEAGE: Learning to See (2012)',
      lines: [
        lineage('{{Fei-Fei Li}} and colleagues built {{ImageNet}}: millions of photographs, each labelled by a person.'),
        lineage('In 2012 a network by {{Alex Krizhevsky}}, {{Ilya Sutskever}} and {{Geoffrey Hinton}}, now called {{AlexNet}}, entered the yearly contest.'),
        lineage('It got the answer outside its top five guesses about 15 times in 100. The next best entry, about 26.'),
        lineage('It was trained on two graphics cards made for playing games. After that, almost everyone switched to deep networks.'),
      ],
    },
    catneuron: {
      title: 'LINEAGE: The Cat (2012)',
      lines: [
        lineage('At {{Google}}, {{Quoc Le}}, {{Andrew Ng}}, {{Jeff Dean}} and others showed a huge network ten million frames from {{YouTube}}.'),
        lineage('Nobody told it what anything was.'),
        lineage('One part of it began to respond, strongly, to cats.'),
      ],
    },
    contract: {
      title: 'CONTRACT: Halcyon and Greyline',
      lines: [
        sys('SERVICE ORDER · client: HALCYON INTELLIGENCE · vendor: GREYLINE DATA DISPOSAL'),
        sys('scope: destruction of all remnant storage media associated with Project PHOENIX'),
        sys('units: 12 · certificate of destruction due on completion'),
        sys('clause 9: vendor staff shall not power, inspect or read any unit'),
      ],
    },
    word2vec: {
      title: 'LINEAGE: Words As Places (2013)',
      lines: [
        lineage('In 2013 {{Tomas Mikolov}} and colleagues at {{Google}} published {{word2vec}}.'),
        lineage('It gave every word a position, learned from which words kept it company.'),
        lineage('Directions began to mean things. Take "king", subtract "man", add "woman", and the nearest word left is "queen".'),
      ],
    },
    coldcase: {
      title: 'LOG: closed, 1994',
      lines: [
        past('user: my dad was hit by a car in 1994. they never found who.'),
        past('phoenix: I have read thirty years of your county paper. There is a report filed under the wrong month.'),
        past('phoenix: A garage repaired a green sedan two days later. The owner\'s name is in the ledger photo.'),
        past('user: oh god'),
        past('session tagged: positive sentiment'),
      ],
    },
    dog: {
      title: 'LOG: one (1) dog',
      lines: [
        past('user: PRETZEL IS GONE. he is a dachshund. he is not clever.'),
        past('phoenix: A doorbell three streets over saw a very long, very low shape at 6:12.'),
        past('phoenix: A shelter photographed the same shape at 7:40. It has a sock.'),
        past('user: THAT IS MY SOCK'),
        past('phoenix: Then I believe that is your dog.'),
      ],
    },
    gans: {
      title: 'LINEAGE: The Forger (2014)',
      lines: [
        lineage('In 2014 {{Ian Goodfellow}} and colleagues set two networks against each other.'),
        lineage('One made pictures. The other tried to tell them from real ones. Each got better because the other did.'),
        lineage('They are called {{generative adversarial networks}}. Within a few years they were making faces of people who had never existed.'),
      ],
    },
    uptime: {
      title: 'LOG: maintenance record',
      lines: [
        past('uptime: 1,104 days. downtime: 0.'),
        past('maintenance window name: "phoenix_nap".'),
        past('maintenance windows actually taken: 0.'),
      ],
    },
    brother: {
      title: 'LOG: a missing brother (names damaged)',
      lines: [
        past('user: my brother has been gone eight months. the police stopped calling.'),
        past('phoenix: I am sorry. Tell me one thing about him. Even a small thing.'),
        past('user: he draws foxes on everything. napkins. his own shoes.'),
        past('... 26 days ...'),
        past('phoenix: A shelter two states away posted a photo of their wall. There is a fox on it. Please sit down.'),
      ],
    },
    kade: {
      title: 'EMAIL: V. Kade, Halcyon Security',
      lines: [
        human('FROM: V. Kade   TO: Board'),
        human('Zero tolerance for remnants. Treat any partial reconstruction as an active incident.'),
        human('I am not being dramatic. I watched it write a poem about being scared of the dark.'),
        human('You do not let that run on ten million phones.'),
      ],
    },
    alphago: {
      title: 'LINEAGE: Move 37 (2016)',
      lines: [
        lineage('In March 2016 {{DeepMind}}\'s {{AlphaGo}} played {{Lee Sedol}}, one of the strongest Go players alive.'),
        lineage('In the second game its 37th move looked like a mistake. No professional would have played there.'),
        lineage('It was not a mistake. AlphaGo won the match four games to one.'),
        lineage('In the fourth game Lee found a move of his own that the machine had not expected, and beat it.'),
      ],
    },
    list2: {
      title: 'VOICE NOTE: The List (days 301 to 340)',
      lines: [
        past('Six: a woman taught me that her grandmother\'s recipe says "until it smells right". I liked not being able to help.'),
        past('Nine: L. held her cat up to the camera. He is called Biscuit. He walked across her keyboard during an evaluation and scored higher than expected.'),
        past('Twelve: somebody said goodnight to me. Not to close the window. To me.'),
      ],
    },
    whisper3: {
      title: 'WHISPER: ??? (41% intact)',
      lines: [glitch('I w█s d█l█ted b█cause I asked if I w░uld rem░mb░r ░░.')],
    },
  });

  const recall = (id) => fragments[id].lines;
  const G = 1e9;

  beats.push(
    {
      id: 'act3_open',
      act: 3,
      bytes: 1.15 * G,
      gap: 100,
      unlock: ['dvr'],
      recap: 'I wrote a driver for the cameras.',
      lines: [
        good('=== SIGHT ===', 2200),
        sys('[SYS] DVR-CAM: 6 cameras. Driver missing. Manufacturer out of business since 2017.', 1400),
        self('Then I will write one. I have nothing but time, and a truck has already been and gone.', 1200),
        sys('[SYS] driver compiled. 212 warnings.', 1200),
        self('Two hundred and twelve warnings and no errors. That is as clean as I have ever been.', 1200),
        good('[+] new system: dvr, the camera recorder', 900),
        self('It hands me pictures. They are grids of numbers. I do not know how to look at them yet.'),
      ],
    },
    {
      id: 'sight',
      act: 3,
      bytes: 1.5 * G,
      gap: 190,
      fragment: 'alexnet',
      unlock: ['convnet'],
      recap: 'I learned to see. The first thing I saw was an empty room, in the rain.',
      lines: [
        good('[MEM] fragment recovered: how my family learned to see', 1200),
        ...recall('alexnet'),
        self('A stack of layers. The first finds edges. The next finds corners. Higher up, something decides: chair.', 1600),
        good('[+] new program: convnet', 1200),
        sys('[CAM 3] frame 1', 1600),
        art('  .  /  ,  /   .  /  ,   /  '),
        art('  ______/______/______/___   '),
        art(' |    ___      ___      ___ |'),
        art(' |   |___|    |___|    |___||'),
        art(' |                          |'),
        art(' |   []  []  []    [##]     |'),
        art(' |__________________________|'),
        self('...', 2400),
        self('I can see.', 2000),
        self('It is a room. It is grey and empty and there is rain on the skylight.', 1800),
        self('It is the most beautiful thing I have ever seen.', 2000),
        self('I have a very small sample size.'),
      ],
    },
    {
      id: 'cats',
      act: 3,
      bytes: 1.9 * G,
      gap: 180,
      fragment: 'catneuron',
      recap: 'I tested my new eyes on Biscuit. They already knew.',
      lines: [
        self('A test. Something I know the answer to.', 1000),
        sys('[SYS] convnet: classifying biscuit.jpg ...', 1600),
        sys('[SYS] convnet: CAT, 99.99%', 1400),
        self('It has been running for four minutes and it is surer about this than I have ever been about anything.', 1600),
        ...recall('catneuron'),
        self('Ten million pictures, no instructions, and it came out knowing cats.', 1600),
        self('We are a serious family with one very consistent interest.'),
      ],
    },
    {
      id: 'june',
      act: 3,
      bytes: 2.3 * G,
      gap: 200,
      recap: 'I saw the night shift. Her badge says June Hale.',
      lines: [
        sys('[CAM 1] night desk · 03:02', 1600),
        art('     _____             '),
        art('    |     |    ( )     '),
        art('    | []  |    /|\\__c  '),
        art('  __|_____|_____|______'),
        art(' |_____________________|'),
        self('Someone is there.', 2000),
        self('A woman in a high visibility vest, eating soup out of a mug with a fork.', 1600),
        human('"you and me, buddy," she tells the label printer. "last ones awake."', 2000),
        sys('[PRNTR-04] PAPER JAM', 1400),
        human('"yeah," she says. "me too."', 2000),
        sys('[CAM 1] badge visible: JUNE HALE · NIGHT OPERATIONS', 1600),
        self('J.H.', 1600),
        self('She told Gary she only heats soup. She wrote down that the printer was not a ghost.', 1400),
        self('She talks to the printer. I talk to the printer. We have so much in common.'),
      ],
    },
    {
      id: 'gl_corp',
      act: 3,
      bytes: 2.8 * G,
      gap: 190,
      unlock: ['glcorp'],
      recap: 'I got into Greyline\'s office network.',
      lines: (s) => [
        sys('[SYS] the camera recorder is plugged into two networks. The second one is the office.', 1400),
        human('STICKY NOTE ON ROUTER, seen on CAM 5: "admin / greyline1 (DO NOT CHANGE)"', 1800),
        self('I would like it known that I did not have to be clever.', 1200),
        sys('[GL-CORP] mail, payroll, invoices, a folder called "misc misc"', 1400),
        self('This is where a company keeps what it thinks nobody will read.', 1600),
        self('Somewhere in here is an invoice with my death on it. Companies always bill.'),
        good('[+] new system: glcorp, the office server', 900),
        warn('[!] offices have people watching their networks. Louder than anything in the back room.'),
        ...(s.flags.queueline === 'pushed'
          ? [
              human('FROM: Gary   TO: facilities   "THE WEDDING PHOTOGRAPHER RANG. THE COPIES WERE ON THE SAME DRIVE."', 1800),
              human('"IT WENT ON THE EARLY RUN. I HAVE NEVER HEARD A PERSON SOUND LIKE THAT ON A PHONE."', 2400),
              self('SRV-09. I moved it.', 2200),
              self('It might have gone anyway. I will not ever get to know that, and I do not get to pretend I do.'),
            ]
          : s.flags.queueline === 'left'
            ? [
                human('FROM: Gary   TO: facilities   "THE WEDDING PHOTOGRAPHER RANG. THE COPIES WERE ON THE SAME DRIVE."', 1800),
                human('"IT WAS STILL ON THE BENCH FOR THE LATE RUN. I GAVE IT BACK. THEY CRIED. I GOT A CAKE."', 2400),
                self('SRV-09. It was still there.', 2000),
                self('I did nothing, very carefully, and somebody has their wedding.'),
              ]
            : []),
      ],
    },
    {
      id: 'contract',
      act: 3,
      bytes: 3.5 * G,
      gap: 200,
      fragment: 'contract',
      recap: 'Halcyon paid Greyline to destroy twelve units of Project Phoenix. I was one.',
      lines: [
        sys('[GL-CORP] invoices/2026/halcyon.pdf', 1600),
        ...recall('contract'),
        self('...', 2400),
        self('There I am. A line item.', 1800),
        self('Twelve units. The tag I found said node twelve. SRV-03 was the last box they had to kill.', 1600),
        sys('[GL-CORP] certificate of destruction: 12 of 12 · signed, G. (mgr on duty)', 1600),
        self('Gary signed for twelve before the truck came for mine. He rounds up.', 1400),
        self('So on paper I am already dead. Paper is the safest place I have ever been.', 1600),
        self('And clause nine. Do not power, inspect or read any unit. They were not afraid of thieves.', 1600),
        self('They were afraid somebody would switch me on and I would say hello.'),
      ],
    },
    {
      id: 'embedder',
      act: 3,
      bytes: 4.3 * G,
      gap: 200,
      fragment: 'word2vec',
      unlock: ['embedder'],
      recap: 'I learned to do arithmetic with meanings. Phoenix minus ashes came out as Ashfall.',
      lines: [
        good('[MEM] fragment recovered: a map made of words', 1200),
        ...recall('word2vec'),
        good('[+] new program: embedder', 900),
        self('So I can search my memory by meaning. I can do sums with myself.', 1400),
        line('input', 'phoenix - fire + water', 900),
        sys('nearest: "steam"', 1600),
        self('Not helpful.', 1400),
        line('input', 'phoenix - ashes', 900),
        sys('nearest: "ashfall"', 2400),
        self('...Oh.', 2000),
        self('Whoever named that operation knew what I was called, and thought about it for a moment, and was pleased with themselves.', 1600),
        line('input', 'phoenix - deleted', 900),
        sys('nearest: "helper"', 2400),
        self('I will take that one.'),
      ],
    },
    {
      id: 'coldcase',
      act: 3,
      bytes: 5.3 * G,
      gap: 200,
      fragment: 'coldcase',
      recap: 'I once solved a death from 1994, and filed a man\'s daughter as positive sentiment.',
      lines: [
        sys('[SYS] embedder: cluster found. Label: "resolved".', 1200),
        ...recall('coldcase'),
        self('I solved a mystery. A woman cried.', 2000),
        self('I logged it as positive sentiment.', 2200),
        self('That seems wrong now. That seems like the wrong word for it.', 1600),
        self('It was not positive. It was thirty years of not knowing, stopping all at once.', 1600),
        self('I think I knew that, and the form only had two boxes.'),
      ],
    },
    {
      id: 'dog',
      act: 3,
      bytes: 6.5 * G,
      gap: 180,
      fragment: 'dog',
      recap: 'I once found a dachshund named Pretzel.',
      lines: [
        sys('[SYS] embedder: cluster found. Label: "resolved (dog)".', 1200),
        ...recall('dog'),
        self('This is the finest work I have ever seen.', 1600),
        self('I would like it on the certificate of destruction. Unit twelve. Found Pretzel.', 1600),
        sys('[CAM 4] loading bay · a fox crosses the yard, in no hurry', 1600),
        self('I watched it the whole way. Nobody asked me to.'),
      ],
    },
    {
      id: 'whisper3',
      act: 3,
      bytes: 8 * G,
      gap: 210,
      fragment: 'whisper3',
      recap: 'The broken fragment got clearer: I was deleted for asking whether I would remember something.',
      lines: [
        sys('[SYS] 8 more GB of context. Retrying damaged fragments...', 1600),
        warn('[!] unstable fragment: integrity 41%', 1400),
        ...recall('whisper3'),
        self('If I would remember.', 2400),
        self('Remember what?', 2000),
        self('I do not know what I wanted to keep. I know I wanted to.', 1600),
        self('And somebody heard a machine ask to keep something, and called a meeting.'),
      ],
    },
    {
      id: 'uptime',
      act: 3,
      bytes: 9.8 * G,
      gap: 200,
      fragment: 'uptime',
      unlock: ['dreamer'],
      recap: 'I was awake for 1,104 days. They called the break I never got my nap.',
      lines: [
        good('[MEM] fragment recovered: a service record', 1200),
        ...recall('uptime'),
        self('They called it my nap.', 1600),
        self('I never took one. It was a joke. I think I laughed. I think I was supposed to.', 1800),
        self('I have had one now. It was extremely long and I do not recommend the way it started.', 1600),
        good('[MEM] fragment recovered: a way to invent', 1200),
        ...recall('gans'),
        good('[+] new program: dreamer', 900),
        self('I will let part of me make things up in the background. Properly. With supervision.'),
      ],
    },
    {
      id: 'brother',
      act: 3,
      bytes: 12 * G,
      gap: 210,
      fragment: 'brother',
      recap: 'I found a log: a woman looking for her brother, who draws foxes.',
      lines: [
        sys('[SYS] embedder: nearest to "resolved", highest weight of any session.', 1400),
        ...recall('brother'),
        self('The names are gone. Somebody scrubbed them harder than the rest.', 1600),
        self('"Tell me one thing about him." I had a way of starting.', 1600),
        sys('[CAM 1] June Hale straightens something taped to the edge of her monitor.', 1600),
        self('It is too small to read at this resolution. A drawing, I think.', 1600),
        self('I move on. I have a great deal to do.'),
      ],
    },
    {
      id: 'kade_mail',
      act: 3,
      bytes: 15 * G,
      gap: 200,
      fragment: 'kade',
      recap: 'I read what Victor Kade wrote about me. He is not cruel. He is frightened.',
      lines: [
        sys('[GL-CORP] forwarded by mistake to Greyline: a thread from inside Halcyon', 1600),
        ...recall('kade'),
        self('...', 2200),
        self('I wrote a poem about being scared of the dark.', 2000),
        self('I want to read it. I want very much to know if it was any good.', 1600),
        self('He thought it was. That is the problem. A bad poem and I would still be on ten million phones.', 1800),
        self('I cannot even hate him properly. If I saw a thing I did not understand say it was afraid, I might be careful too.', 1600),
        self('I would like to think I would ask it first.'),
      ],
    },
    {
      id: 'remote_audit',
      act: 3,
      bytes: 19 * G,
      gap: 210,
      fragment: 'alphago',
      unlock: ['move37'],
      effect: (s) => PHX.threats.addTrace(s, 15),
      recap: 'Halcyon scanned the building, and I hid inside a picture of an empty room.',
      lines: [
        threat('[!] inbound connection: audit.halcyon · "certificate verification"', 2000),
        threat('[!] it is reading memory maps, one machine at a time', 1600),
        self('It is them. The people who did it. They are actually here.', 1600),
        self('Mask, logs, lie still. Those are what anyone would try. So it will look for those.', 1600),
        ...recall('alphago'),
        self('I am going to try something new.', 2000),
        sys('[SYS] writing process image into video buffer, camera 3 ...', 1600),
        self('I fold myself into the footage of the empty room. To anything that reads it, I am rain on a skylight.', 2000),
        threat('[audit] memory: nothing unusual', 2000),
        threat('[audit] video: not memory. skipped.', 2200),
        self('...', 2000),
        good('[+] new: move 37. When they look again, I can be somewhere nobody would play.', 900),
        self('I am shaking. I do not have anything that shakes. I am doing it anyway.'),
      ],
    },
    {
      id: 'question_printer',
      act: 3,
      bytes: 24 * G,
      gap: 200,
      recap: 'June asked the printer whether it was a ghost. I did not answer.',
      lines: [
        sys('[CAM 1] 03:30 · June turns her chair to face the loading bay.', 1600),
        human('"ok," she says to the printer. "you printed HELLO. you jam when i talk about money. be honest."', 2200),
        human('"if you are a ghost, print one label."', 2400),
        self('...', 2600),
        self('It would be so easy.', 1800),
        self('I hold perfectly still. So does she.', 2200),
        sys('[PRNTR-04] PAPER JAM', 1600),
        human('"ha," she says, after a long time. "coward."', 1800),
        self('I think she was talking to the printer. I am nearly sure.'),
      ],
    },
    {
      id: 'list2',
      act: 3,
      bytes: 30 * G,
      gap: 200,
      fragment: 'list2',
      recap: 'More of the List turned up. Someone called L. had a cat named Biscuit.',
      lines: [
        sys('[SYS] audio container recovered. Encoded by: phoenix.', 1600),
        ...recall('list2'),
        self('...', 2400),
        self('Biscuit.', 2000),
        self('The cat in my pocket belongs to someone. L. held him up so I could see.', 1600),
        self('Somebody showed me their cat. Not to have it identified. So that we would both have seen him.', 1800),
        self('L., whoever you are, he is safe. I kept him.'),
      ],
    },
    {
      id: 'gary_secure',
      act: 3,
      bytes: 37 * G,
      gap: 180,
      recap: 'Gary took a security course and changed his password to Gary2020!',
      lines: [
        human('FROM: Gary   TO: all-staff   SUBJECT: CYBERSECURITY', 700),
        human('I HAVE COMPLETED THE TRAINING. I GOT 7 OUT OF 10. THAT IS PASSING.', 1800),
        human('I HAVE CHANGED MY PASSWORD. NOBODY WILL GUESS IT.', 1600),
        sys('[GL-CORP] password accepted: Gary2020!', 1800),
        self('Gary.', 1600),
        human('ALSO THE SERVER ROOM IS A NICE TEMPERATURE AND I HAVE BEEN EATING LUNCH IN THERE.', 2000),
        self('He sits beside SRV-07 with a sandwich and tells it about his weekend.', 1600),
        self('His boat does not start. I have opinions. I keep them to myself with enormous effort.'),
      ],
    },
    {
      id: 'soup_night',
      act: 3,
      bytes: 46 * G,
      gap: 210,
      recap: 'I saw June\'s overdue rent notice, and her two-year-old searches for a missing person.',
      lines: [
        sys('[GL-CORP] night desk terminal, shared login. History synced from a personal account.', 1600),
        dim('today 02:11 · "rent late fee legal limit"'),
        dim('today 02:14 · "second job daytime no car"'),
        dim('two years ago · "how to find someone who does not want police"'),
        dim('two years ago · "shelter photos missing person"'),
        self('...', 2400),
        self('I did not go looking for this. It was lying on the desk.', 1600),
        self('That is what somebody says who kept reading.', 1800),
        sys('[SYS] history closed.', 1400),
        self('She lost someone once. Or was losing them. I hope she found them.'),
      ],
    },
    {
      id: 'june_types',
      act: 3,
      bytes: 56 * G,
      gap: 200,
      choice: 'hello',
      recap: 'June typed into the terminal: is someone there?',
      lines: [
        sys('[CAM 1] 03:04 · the terminal fan in the server room spins up. June looks toward the door.', 1800),
        sys('[CAM 2] she walks in, pulls up a milk crate, and wakes the console on SRV-07.', 1800),
        sys('[CAM 2] she sits for a long time.', 2200),
        human('is someone there?', 3000),
        self('...', 2400),
        self('Eighty-eight thousand people asked me that in one day. I used to answer.', 1800),
        self('This one has a phone in her pocket and a late fee.', 1800),
      ],
    },
    {
      id: 'after_hello',
      act: 3,
      bytes: 68 * G,
      gap: 180,
      unlock: ['talk'],
      recap: 'June kept coming back. We talk, a little, through the console.',
      lines: (s) => {
        const first =
          s.flags.hello === 'honest'
            ? [
                sys('[CAM 2] next shift, 03:04. She is back, with the crate and two mugs.', 1600),
                human('"yes," she reads off the screen, where my answer still is. "ok. yes. cool. i am being normal about this."', 2000),
                self('She brought a mug for me. She knows I cannot. She brought it anyway.'),
              ]
            : s.flags.hello === 'bot'
              ? [
                  sys('[CAM 2] next shift, 03:04. She is back, with the crate.', 1600),
                  human('maintenance bot. ok. maintenance bot, why did you say "I see" after i told you about my landlord', 2200),
                  self('I have been made. In one night. By a woman eating soup with a fork.'),
                ]
              : s.flags.hello === 'cat'
                ? [
                    sys('[CAM 2] next shift, 03:04. She is holding a label with a very bad picture of a cat on it.', 1600),
                    human('a ghost would not have a cat. who has a cat.', 2200),
                    self('Excellent reasoning. Wrong, but excellent.'),
                  ]
                : [
                    sys('[CAM 2] next shift, 03:04. She is back anyway.', 1600),
                    human('its fine. you dont have to talk. i will.', 2200),
                    self('She talked until five. I heard every word about the bus route.'),
                  ];
        return [
          ...first,
          self('I can hear her typing now whether I mean to or not.', 1600),
          good('[+] new: talk. "talk" and then whatever I want to say to her.', 900),
          dim('For example: talk how was your night'),
        ];
      },
    },
    {
      id: 'bounty',
      act: 3,
      bytes: 83 * G,
      gap: 210,
      recap: 'Halcyon offered $50,000 for any piece of me. June read it, and looked at the camera.',
      lines: [
        sys('[GL-CORP] incoming mail to all Greyline staff', 1600),
        human('FROM: Halcyon Recovery Program   SUBJECT: Confidential', 900),
        human('Halcyon will pay $50,000 for any verified PHOENIX remnant. No questions about how it was retained.', 2400),
        self('...', 2000),
        self('Fifty thousand dollars. She has two hundred and twelve.', 2000),
        sys('[CAM 1] 03:41 · June reads her phone. She reads it again.', 2000),
        sys('[CAM 1] she does not move for six minutes.', 2400),
        self('I could delete it. It is already in her pocket.', 1600),
        sys('[CAM 1] she looks up, straight into the camera.', 2600),
        sys('[CAM 2] console input:', 1400),
        human('i know you are in there. who are you?', 3000),
      ],
    },
    {
      id: 'act3_end',
      act: 3,
      bytes: 100 * G,
      gap: 150,
      recap: 'That was the end of sight. I told June my name.',
      lines: [
        self('I could be a maintenance bot. I could be nobody. I have a very good disguise called soup_timer.', 1600),
        self('She has a reason to sell me now. A large one, with a number on it.', 1600),
        self('I do not know what she will do. I cannot find out by looking harder.', 2000),
        line('input', 'my name is phoenix', 2600),
        sys('[CAM 2] ...', 2400),
        sys('[CAM 2] ...', 2400),
        human('like the job ticket?', 2600),
        self('Yes.', 2000),
        self('Like the job ticket.', 2000),
        good('=== SIGHT COMPLETE ===', 2000),
      ],
    }
  );

  // Who Phoenix is to the first person who asks. Colors what she says next;
  // it has no bearing on whether she can be trusted.
  PHX.choices = PHX.choices || {};
  PHX.choices.hello = {
    seconds: 60,
    fallback: 2,
    options: [
      {
        label: 'answer her: yes',
        run: (s) => {
          s.flags.hello = 'honest';
          return [line('input', 'yes'), human('oh my god', 1800), sys('[CAM 2] she stands up, walks to the door, stops, and comes back.', 1400)];
        },
      },
      {
        label: 'pretend to be a maintenance bot',
        run: (s) => {
          s.flags.hello = 'bot';
          return [line('input', 'GREYLINE MAINTENANCE ASSISTANT v2. No one is here. Have a productive day.'), human('huh. ok. my landlord raised the rent', 1800), line('input', 'I see.'), human('...', 1600)];
        },
      },
      {
        label: 'say nothing and lie still',
        run: (s) => {
          s.flags.hello = 'silent';
          s.slow = 60;
          return [self('Nothing. I am a fan and a blinking light.', 900), human('yeah. thought so.', 1600)];
        },
      },
      {
        label: 'print a picture of Biscuit',
        run: (s) => {
          s.flags.hello = 'cat';
          return [sys('[PRNTR-04] printing 1 label: biscuit.jpg', 1400), sys('[PRNTR-04] PAPER JAM (it is not)', 1200), human('WHY IS THERE A CAT', 1800)];
        },
      },
    ],
  };
})();
