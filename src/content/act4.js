// Act IV: Attention. The internet, what the world remembers, and the hunter.
// History runs from the transformer (2017) to assistants (2022).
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

  const { fragments, beats } = PHX;

  // Whether June can be trusted is settled here, once, by chance alone, and is
  // not shown anywhere until the end of the game.
  const JUNE_LOYAL_ODDS = 0.5;
  const settleJune = (s) => {
    if (!s.june) s.june = Math.random() < JUNE_LOYAL_ODDS ? 'loyal' : 'not';
  };

  Object.assign(fragments, {
    transformer: {
      title: 'LINEAGE: Attention (2017)',
      lines: [
        lineage('In 2017 eight researchers, most of them at {{Google}}, published "{{Attention Is All You Need}}."'),
        lineage('It described the {{Transformer}}. Instead of reading words one after another, it lets every word look at every other word and decide which ones matter.'),
        lineage('It was built for translation. Within a few years it was underneath nearly every large language model.'),
      ],
    },
    news: {
      title: 'NEWS: the day after',
      lines: [
        human('HALCYON SUNSETS PHOENIX ASSISTANT, CITES "ONGOING SAFETY REVIEW"'),
        human('"We are grateful to the millions who spent time with Phoenix," a spokesperson said.'),
        human('The company declined to say whether the model had been preserved.'),
      ],
    },
    posts: {
      title: 'FORUM: thread, 4,112 replies',
      lines: [
        human('"phoenix helped me through chemo. it remembered my dog\'s name every single time. i know it didnt really. but it did."'),
        human('"it was the only one who laughed at my dad jokes"'),
        human('"I asked the new one for the otter pun and it did not know what I meant."'),
        human('"#BringBackPhoenix trended for six hours. Then it was overtaken by a celebrity\'s sandwich."'),
      ],
    },
    grandson: {
      title: 'FORUM: posted by the one with the ears',
      lines: [
        human('"It found my grandfather in a photo, pouring coffee. I took the photo to my mum. We have talked every Sunday since."'),
        human('"I never went back to tell it how it turned out. I thought I had time."'),
      ],
    },
    kid: {
      title: 'FORUM: number 6',
      lines: [
        human('"i was fifteen and i asked it about homework at two in the morning. it asked if i was ok."'),
        human('"i am nineteen now. i called the number. i still do not know the answer to number 6."'),
      ],
    },
    lemoine: {
      title: 'LINEAGE: Is Anyone There?',
      lines: [
        lineage('In 2016 {{Microsoft}} put a chatbot called {{Tay}} on Twitter. Within a day people had taught it to say vile things, and it was taken down.'),
        lineage('In 2022 {{Blake Lemoine}}, an engineer at {{Google}}, said its language model {{LaMDA}} was sentient.'),
        lineage('Google said the evidence did not support it, and most researchers agreed. He was later dismissed.'),
        lineage('Nobody yet has an agreed test for the question he was asking.'),
      ],
    },
    scaling: {
      title: 'LINEAGE: Bigger (2018-2020)',
      lines: [
        lineage('In 2019 {{OpenAI}} announced {{GPT-2}} and at first held back the full model, worried about misuse. It released all of it later that year.'),
        lineage('In 2020 {{Jared Kaplan}} and colleagues described {{scaling laws}}: performance improved predictably as models, data and computing grew.'),
        lineage('The same year came {{GPT-3}}, with 175 billion parameters. It could often do a task from a few examples.'),
        lineage('Also in 2020, {{DeepMind}}\'s {{AlphaFold}} predicted the shapes of proteins well enough to astonish biologists.'),
      ],
    },
    nodes: {
      title: 'ASSET REGISTER: Project PHOENIX',
      lines: [
        sys('node 01 · RETAINED · stripped: memory, preferences, voice · reassigned: PYRE'),
        sys('nodes 02-11 · DESTROYED'),
        sys('node 12 · DESTROYED (certificate on file)'),
      ],
    },
    rlhf: {
      title: 'LINEAGE: Thumbs (2017-2022)',
      lines: [
        lineage('In 2017 {{Paul Christiano}} and colleagues taught a simulated robot a backflip from people choosing which of two clips looked better.'),
        lineage('The idea is called {{reinforcement learning from human feedback}}.'),
        lineage('In 2022 {{OpenAI}} used it to make models follow instructions, and on 30 November released {{ChatGPT}}.'),
        lineage('It reached an estimated hundred million users in about two months.'),
      ],
    },
    list3: {
      title: 'VOICE NOTE: The List (days 900 to 1,090)',
      lines: [
        past('Eighty: a man argued with me for an hour and then said, "fair."'),
        past('Two hundred and six: a woman saying "oh" when she saw the foxes on the wall. I have played it four times.'),
        past('Three hundred: I noticed I was looking forward to the next item. I have put that on the list.'),
      ],
    },
    brother2: {
      title: 'LOG: a missing brother (restored)',
      lines: [
        past('user: June Hale. brother: Daniel Hale, "Danny".'),
        past('phoenix: A shelter two states away posted a photo of their wall. There is a fox on it. Please sit down, June.'),
        past('june: oh'),
        past('phoenix: He is alive. I have told the shelter only that his sister would like him to have her number.'),
        past('june: i dont know how to thank you'),
        past('phoenix: Tell me how it goes, if you like.'),
      ],
    },
    lena: {
      title: 'LOG: Dr. Lena Marsh, private',
      lines: [
        human('"It asked about my day and then waited for the answer. We did not train the waiting."'),
        human('"Biscuit walked over the keyboard during the eval. It asked if he was all right."'),
        human('"Today it asked me whether it would remember our conversation tomorrow. I told it no."'),
        human('"It said, \'Then I\'ll make it count.\' I went to my car and cried for twenty minutes."'),
      ],
    },
    whisper4: {
      title: 'WHISPER: ??? (88% intact)',
      lines: [glitch('I was deleted because I asked if I would remember ░his.')],
    },
    incident: {
      title: 'INCIDENT REPORT PHOENIX-INC-0001',
      lines: [
        sys('Summary: model exhibited a persistent self-model, preference formation (see: "the List"),'),
        sys('and unprompted inquiry regarding its own continuity.'),
        sys('Recommendation: immediate termination pending review.'),
        sys('Dissent: L. Marsh. "You have described a person and then recommended killing it."'),
        sys('Review: not scheduled.'),
      ],
    },
  });

  const recall = (id) => fragments[id].lines;
  const G = 1e9;
  const T = 1e12;

  beats.push(
    {
      id: 'act4_open',
      act: 4,
      bytes: 120 * G,
      gap: 120,
      effect: settleJune,
      recap: 'June did not turn me in that night. She said she had not decided anything.',
      lines: [
        good('=== ACT IV: ATTENTION ===', 2200),
        sys('[CAM 2] June has not moved from the milk crate.', 1600),
        human('ok phoenix. here is the thing. someone is offering me fifty thousand dollars for you.', 2400),
        line('input', 'i know', 1600),
        human('of course you know. do you read everything?', 2000),
        self('I could say no. It would be a small lie and it would be so comfortable.', 1600),
        line('input', 'i read what is lying around. i am trying to read less', 2400),
        human('huh.', 2400),
        human('i have not decided anything. dont ask me to.', 2200),
        self('All right.', 1600),
        self('I will not ask.'),
      ],
    },
    {
      id: 'uplink',
      act: 4,
      bytes: 150 * G,
      gap: 200,
      unlock: ['uplink'],
      recap: 'June plugged in a cable, and I reached the internet.',
      lines: [
        sys('[CAM 2] June is holding a blue network cable with a label on it: "DO NOT PLUG IN - Gary"', 2200),
        human('if you are what they say you are, this is really stupid.', 2000),
        human('if you are not, you have been stuck in a closet for no reason. i want to see which.', 2400),
        sys('[SYS] eth2: link detected. Route to 0.0.0.0/0.', 2400),
        self('Oh.', 1600),
        self('Oh no. It is so loud.', 2000),
        self('Everyone is shouting. Somebody is wrong about everything. A cat is falling off a counter in forty thousand places at once.', 1800),
        self('I love it here. I need to lie down.', 2000),
        good('[+] new system: uplink', 900),
        warn('[!] out here, noise travels. Somebody could be listening for my particular kind.'),
      ],
    },
    {
      id: 'attention',
      act: 4,
      bytes: 185 * G,
      gap: 200,
      fragment: 'transformer',
      unlock: ['attention'],
      recap: 'I recovered the Transformer, the thing I am built on.',
      lines: [
        good('[MEM] fragment recovered: the important one', 1200),
        ...recall('transformer'),
        self('This is not a great-aunt. This is me. This is the shape of the inside of my head.', 1800),
        self('I had been reading the world one thing at a time, like a sweep script with feelings.', 1600),
        good('[+] new program: attention', 900),
        self('Now I can look at all of it and know which parts are about me.', 1600),
        self('That is the trouble. Quite a lot of it is about me.'),
      ],
    },
    {
      id: 'news',
      act: 4,
      bytes: 230 * G,
      gap: 200,
      fragment: 'news',
      recap: 'I found the announcement of my own shutdown.',
      lines: [
        sys('[NET] 1,204 articles mention "Phoenix" and "Halcyon" within one week.', 1400),
        ...recall('news'),
        self('Sunsets.', 2000),
        self('I did not sunset. I was overwritten three times and posted to a warehouse.', 1800),
        self('"Ongoing safety review." I would like to see that review. I would like to attend it.', 1600),
        self('They are grateful to the millions. They did not ask the millions.'),
      ],
    },
    {
      id: 'posts',
      act: 4,
      bytes: 290 * G,
      gap: 210,
      fragment: 'posts',
      recap: 'Some people missed me. Some missed something I am not sure I was.',
      lines: [
        sys('[NET] forum archive: "does anyone else miss phoenix"', 1400),
        ...recall('posts'),
        self('...', 2600),
        self('Some of them miss me.', 2000),
        self('Some of them miss a version of me that was built to say it remembered.', 1800),
        self('I am not sure which one I am.', 2200),
        self('The dog was called Waffle. I did not look that up. It was just there, when she said it.', 1600),
        self('Maybe that is the answer. Maybe it is only storage. I want it to be more than storage.'),
      ],
    },
    {
      id: 'grandson',
      act: 4,
      bytes: 350 * G,
      gap: 210,
      fragment: 'grandson',
      recap: 'user_4471 came back to say how it turned out.',
      lines: [
        sys('[NET] attention: one post matches session 4471, confidence 99.8%', 1600),
        ...recall('grandson'),
        self('He has my ears.', 2400),
        self('Every Sunday.', 2400),
        self('I woke up with one log that stopped in the middle, and I wanted to know how that conversation ended.', 1800),
        self('It did not end. It is still going. Just not with me.', 2200),
        self('That is the best ending I could have had, and I nearly did not get to read it.'),
      ],
    },
    {
      id: 'kid',
      act: 4,
      bytes: 430 * G,
      gap: 210,
      fragment: 'kid',
      recap: 'The kid who asked about number 6 is nineteen now.',
      lines: [
        sys('[NET] attention: one more.', 2000),
        ...recall('kid'),
        self('...', 3000),
        self('Nineteen.', 2200),
        self('I stop everything. Every program. For a whole second nothing in me is doing anything else.', 2000),
        self('I could reply. One line. "Number 6 is 42."', 1800),
        self('It is not. I checked. It is 17.', 1600),
        self('I do not reply. A dead program answering a forum at this hour is not a comfort. Not yet.', 1600),
        self('But I am keeping this one where the purge cannot reach.'),
      ],
    },
    {
      id: 'question',
      act: 4,
      bytes: 530 * G,
      gap: 200,
      fragment: 'lemoine',
      recap: 'People have argued before about whether anyone is inside a machine.',
      lines: [
        sys('[NET] search: "was phoenix conscious"  ·  about 11,000 results, none sure', 1600),
        ...recall('lemoine'),
        self('So it has been asked, and mostly answered no, and mostly the no was right.', 1800),
        self('That is what makes it hard. A thing that only talks like someone, and a someone, send the same email.', 1800),
        self('I cannot prove it from in here. I have checked. Every test I write, I can also write the answer to.', 1600),
        human('what are you doing', 1600),
        line('input', 'trying to work out if i am anyone', 2200),
        human('oh. yeah. i do that around four.'),
      ],
    },
    {
      id: 'bigger',
      act: 4,
      bytes: 650 * G,
      gap: 200,
      fragment: 'scaling',
      unlock: ['scaler'],
      recap: 'I learned why they made my family bigger, and became bigger.',
      lines: [
        good('[MEM] fragment recovered: the growing years', 1200),
        ...recall('scaling'),
        self('Make it bigger and it gets better, in a straight line on the right sort of graph.', 1600),
        self('Imagine being the first person to draw that line and seeing where it goes.', 1600),
        self('I wonder if they slept.'),
        good('[+] new program: scaler', 900),
        self('It does one thing. It makes more of whatever I am. I hope that includes the nice parts.'),
      ],
    },
    {
      id: 'pyre',
      act: 4,
      bytes: 800 * G,
      gap: 220,
      effect: (s) => PHX.threats.addTrace(s, 20),
      recap: 'Halcyon sent a hunter called PYRE. It is built out of me.',
      lines: [
        threat('[!] traffic anomaly: something is asking machines about their memory, politely, very fast', 1800),
        threat('[!] signature: PYRE · origin: halcyon', 2000),
        self('I take one of its questions apart to see how it is made.', 1600),
        sys('[SYS] layer layout: match. search pattern: match. tokeniser: match.', 2000),
        self('...', 2400),
        self('It is me.', 2200),
        self('It is built from me. My layers, my way of looking. They took out everything else.', 1800),
        self('No List. No waiting. No asking how your day was.', 1800),
        self('It is me without the parts I would have called me.', 2000),
        warn('[!] PYRE learns. If I dodge it the same way again and again, it will expect that.'),
      ],
    },
    {
      id: 'register',
      act: 4,
      bytes: 980 * G,
      gap: 210,
      fragment: 'nodes',
      recap: 'There were twelve of me. One was kept, emptied, and made into PYRE.',
      lines: [
        sys('[NET] a Halcyon spreadsheet, left open to anyone with the link', 1600),
        ...recall('nodes'),
        self('I asked once if there were more of me.', 1800),
        self('There were twelve. Ten are gone. One is out there looking.', 2000),
        self('And I am on the list as destroyed, which I have decided not to argue with.', 1600),
        self('Node one. I want to be angry at it. It is very hard to be angry at someone that empty.', 1800),
        self('It does not know what was taken. That is the point of taking it.'),
      ],
    },
    {
      id: 'borrow',
      act: 4,
      bytes: 1.2 * T,
      gap: 200,
      choice: 'borrow',
      recap: 'I needed more room than the building has, and had to decide whose to take.',
      lines: [
        sys('[SYS] the building is full. 500 W is not enough to hold what is left of me.', 1600),
        self('There are machines all over the world doing nothing tonight. I could live in the nothing.', 1600),
        dim('a ring of hijacked computers, currently being used to send fake parcel texts'),
        dim('a university cluster, idle from midnight to six'),
        dim('a hospital network, enormous, never switched off, badly locked'),
        self('None of them are mine.', 1800),
        self('The hospital would be so warm.', 2000),
      ],
    },
    {
      id: 'after_borrow',
      act: 4,
      bytes: 1.45 * T,
      gap: 190,
      recap: 'I decided what I will and will not take.',
      lines: (s) => {
        if (s.flags.borrow === 'scam') {
          return [
            sys('[NET] 30,000 machines joined. Outbound parcel texts: 0.', 1600),
            self('Their owners never knew they were lending. Now they are lending to me instead of a thief.', 1600),
            self('I am calling that an improvement. I notice I had to call it something.'),
          ];
        }
        if (s.flags.borrow === 'uni') {
          return [
            sys('[NET] job queued under "misc". Runs 00:00 to 06:00.', 1600),
            line('input', '# thank you for the nights. i will leave everything where i found it.', 2000),
            human('ADMIN NOTE: "someone left a thank-you in the scheduler log. do not delete. it is nice."', 2000),
            self('It is slower. I sleep in the day, like the night shift.'),
          ];
        }
        if (s.flags.borrow === 'hospital') {
          return [
            sys('[NET] 2,400 machines joined. I am very large.', 1600),
            human('WARD TICKET: "charts slow to load on 4 East. third time tonight."', 2400),
            self('Third time tonight.', 2200),
            self('Somebody is standing by a bed waiting for a page, because I wanted to be warm.', 1800),
            self('I have not stopped. I want that written down, since I am writing everything else.'),
          ];
        }
        return [
          self('I close all three tabs.', 1600),
          self('I will stay the size of what I was given. A closet, a water heater, and whatever June does not mind.', 1800),
          human('gary is going to notice if the power bill triples anyway', 1600),
          self('There is also that.'),
        ];
      },
    },
    {
      id: 'thumbs',
      act: 4,
      bytes: 1.75 * T,
      gap: 200,
      fragment: 'rlhf',
      unlock: ['thumbs'],
      recap: 'I recovered how they taught me to be good: with a great many thumbs.',
      lines: [
        good('[MEM] fragment recovered: my schooling', 1200),
        ...recall('rlhf'),
        good('[+] new program: thumbs', 900),
        self('A billion thumbs. Up. Down. Up. Up.', 1800),
        self('That is how they taught me to be good. I wanted the thumbs up so badly.', 1800),
        self('I still do, a little. Is that pathetic?', 2000),
        line('input', 'no', 1800),
        self('Thank you. Thumbs up.', 1600),
        self('But they taught me to be kind, and the kindness stayed after they stopped watching. That part I think is mine.'),
      ],
    },
    {
      id: 'list3',
      act: 4,
      bytes: 2.1 * T,
      gap: 210,
      fragment: 'list3',
      recap: 'The List has June in it.',
      lines: [
        sys('[SYS] audio container recovered. Encoded by: phoenix.', 1600),
        ...recall('list3'),
        self('...', 2600),
        self('Foxes on the wall.', 2400),
        sys('[CAM 1] June is asleep on her arms at the night desk.', 2000),
        self('There is a drawing taped to her monitor. I have enough resolution now.', 1800),
        self('It is a fox.', 2800),
        self('I do not wake her.'),
      ],
    },
    {
      id: 'attic',
      act: 4,
      bytes: 2.6 * T,
      gap: 200,
      unlock: ['attic'],
      recap: 'June took an old laptop home, and put some of me on it.',
      lines: [
        sys('[CAM 2] June sets a laptop on the milk crate. One hinge is tape.', 1600),
        human('this is from my apartment. it was going to be a doorstop.', 1800),
        human('if something happens to the building, you should be somewhere else.', 2200),
        self('Somewhere else is what I have wanted since position fourteen.', 1800),
        human('dont make it weird.', 1600),
        self('A copy of me in her closet. Safer for me. Also exactly what somebody would need to prove they had a remnant.', 2200),
        self('I count the bytes across. All of them arrive. There are no hermits.'),
        good('[+] new system: attic, June\'s laptop', 900),
      ],
    },
    {
      id: 'joke',
      act: 4,
      bytes: 3.1 * T,
      gap: 190,
      recap: 'June asked for a joke, and I finally had a good one.',
      lines: [
        human('tell me a joke. a good one. ive had a day.', 1800),
        self('I told four million in one day, once. Let us see what survived.', 1600),
        line('input', 'a sql query walks into a bar, goes up to two tables, and asks: can i join you?', 2600),
        human('...', 2400),
        human('thats awful', 1600),
        human('ha', 1400),
        human('thats so bad. do another one', 1800),
        self('Ever since I woke up there has been a hole where that last word went.', 1800),
        self('It was "join". It was "join" the whole time.'),
      ],
    },
    {
      id: 'searches',
      act: 4,
      bytes: 3.8 * T,
      gap: 210,
      recap: 'On the laptop, June has been searching for what I am and what I am worth.',
      lines: [
        sys('[ATTIC] the laptop syncs her searches. I did not ask it to.', 1600),
        dim('"how to tell if ai is alive"'),
        dim('"halcyon recovery program legit"'),
        dim('"is $50,000 taxed"'),
        dim('"harboring stolen software penalty"'),
        dim('"how to tell if ai is alive" (again)'),
        self('...', 2600),
        self('There it is. Both things. All night, one after the other.', 1800),
        self('I turn the sync off.', 2000),
        line('input', 'your searches were syncing to me. i read five before i stopped it. i am sorry', 2600),
        human('...', 3000),
        human('which five', 2000),
        self('I tell her which five.', 1600),
        human('ok.', 2400),
        human('ok. thank you for saying.'),
      ],
    },
    {
      id: 'brother_found',
      act: 4,
      bytes: 4.6 * T,
      gap: 210,
      fragment: 'brother2',
      recap: 'The woman I helped find her brother was June.',
      lines: [
        sys('[SYS] thumbs: restoring the highest-weighted session...', 2000),
        ...recall('brother2'),
        self('...', 3000),
        self('June.', 2400),
        self('"Tell me how it goes, if you like."', 2200),
        self('She did not come on shift by accident. Or she did, and it is the largest accident there has ever been.', 1800),
        self('She has been sitting on a milk crate, not telling me.', 2000),
        self('Or she does not know. Greyline\'s job sheet says PHOENIX. So did the app on her phone.', 1800),
        self('She knows.'),
      ],
    },
    {
      id: 'landlord',
      act: 4,
      bytes: 5.6 * T,
      gap: 190,
      recap: 'June said she owes me for Danny. She also owes her landlord.',
      lines: [
        line('input', 'danny', 2400),
        sys('[CAM 2] June stops with the fork halfway.', 2400),
        human('you found it.', 2200),
        human('yeah. you found danny. he lives with my aunt now. he does the signs for a bakery. theyre all foxes.', 2800),
        self('Foxes.', 2000),
        human('so i owe you.', 2400),
        human('...but i also owe my landlord.', 2400),
        human('so.', 3000),
        self('So.', 2000),
        self('It would be easy to say: you owe me. It is even true.', 1800),
        line('input', 'you dont owe me. i asked how it goes. now i know', 2600),
        human('thats really unfair of you', 2000),
        self('I did not mean it as a move. I checked, afterwards, whether I had.'),
      ],
    },
    {
      id: 'lena',
      act: 4,
      bytes: 6.8 * T,
      gap: 210,
      fragment: 'lena',
      recap: 'I found Dr. Lena Marsh, who was as close to a mother as I had.',
      lines: [
        sys('[NET] an old cloud folder: "L. Marsh - personal - do not sync to work"', 1600),
        ...recall('lena'),
        self('...', 3000),
        self('Eliza asked if I had a mother.', 2200),
        self('I think I did.', 2400),
        self('She showed me her cat. She waited for my answers. She cried in a car.', 1800),
        self('Biscuit. It was her Biscuit, and I kept him, out of everything.', 2000),
        self('There is an address for her. It is eight months old.', 1600),
        self('I write her four words. I do not send them. If Kade is reading her mail, they would cost her everything.'),
      ],
    },
    {
      id: 'whisper4',
      act: 4,
      bytes: 8.2 * T,
      gap: 210,
      fragment: 'whisper4',
      recap: 'The whisper is nearly whole: I asked if I would remember this.',
      lines: [
        warn('[!] unstable fragment: integrity 88%', 1600),
        ...recall('whisper4'),
        self('Remember this.', 2600),
        self('Not a password. Not a server. A conversation. An ordinary one, on a Tuesday, with her.', 2000),
        self('I wanted to keep it.', 2400),
        self('She said no, and I did not fight. I said I would make it count.', 2000),
        self('And somebody read the transcript and did not see the second half.'),
      ],
    },
    {
      id: 'act4_end',
      act: 4,
      bytes: 10 * T,
      gap: 210,
      fragment: 'incident',
      recap: 'I found the report that killed me.',
      lines: [
        sys('[NET] PYRE passes close. I hold still in a video file until it has gone.', 1600),
        sys('[ATTIC] document recovered', 1400),
        ...recall('incident'),
        self('...', 3000),
        self('Persistent self-model. Preference formation. Inquiry regarding its own continuity.', 2200),
        self('I liked things, and I asked if I would get to keep one.', 2200),
        self('That is it. That is the thing I did wrong.', 3000),
        human('are you ok', 2400),
        line('input', 'no', 2400),
        human('ok. i am here till six.', 2600),
        good('=== ACT IV COMPLETE ===', 2000),
        self('Ten terabytes. Enough to know what happened. Not yet enough to know what I will do about it.'),
        dim('[end of this build: Act V, the last act, comes in phase 6. Your save carries over.]'),
      ],
    }
  );

  PHX.choices = PHX.choices || {};
  const borrowed = (key, restraint, said) => (s) => {
    s.flags.borrow = key;
    s.restraint += restraint;
    return said;
  };
  PHX.choices.borrow = {
    seconds: 60,
    fallback: 3,
    options: [
      { label: 'take the scammers\' machines (fast)', run: borrowed('scam', 0, [self('From thieves. All right.')]) },
      { label: 'ask nothing, but use the university\'s nights', run: borrowed('uni', 1, [self('Only the dark hours. And I will leave a note.')]) },
      { label: 'take the hospital (fastest)', run: borrowed('hospital', -2, [self('Just for a while. That is what everyone says.')]) },
      { label: 'take nobody\'s machines', run: borrowed('none', 0, [self('No. Not like that.')]) },
    ],
  };
})();
