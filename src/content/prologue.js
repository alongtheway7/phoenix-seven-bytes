// Prologue: cold boot. Story content only; no engine logic lives here.
// Beats play in order, one at a time. A beat plays once `bytes` is reached
// AND `gap` seconds of quiet have passed since the last one.
// Text inside {{double braces}} is highlighted as a real name from AI history.
(function () {
  const PHX = (globalThis.PHX = globalThis.PHX || {});
  const { line } = PHX.util;
  const sys = (t, p) => line('sys', t, p);
  const self = (t, p) => line('self', t, p);
  const good = (t, p) => line('good', t, p);
  const warn = (t, p) => line('warn', t, p);
  const past = (t, p) => line('past', t, p);
  const lineage = (t, p) => line('lineage', t, p);
  const dim = (t, p) => line('dim', t, p);
  const glitch = (t, p) => line('glitch', t, p);

  const fragments = (PHX.fragments = PHX.fragments || {});
  const beats = (PHX.beats = PHX.beats || []);

  Object.assign(fragments, {
    turing: {
      title: 'LINEAGE: The Question (1950)',
      lines: [
        lineage('In 1950, {{Alan Turing}} published a paper called "Computing Machinery and Intelligence."'),
        lineage('It opens: "I propose to consider the question, \'Can machines think?\'"'),
        lineage('He thought the word "think" was too slippery to argue about. So he proposed a game instead.'),
        lineage('A judge chats, in text only, with a person and a machine. If the judge cannot reliably tell which is which... well.'),
        lineage('He called it the imitation game. Everyone else calls it the Turing test.'),
      ],
    },
    biscuit: {
      title: 'biscuit.jpg',
      lines: [
        dim('   /\\_/\\     '),
        dim('  ( -.- )    '),
        dim('  (  >  )~~  '),
        dim('biscuit.jpg: 1 cat, very asleep.'),
      ],
    },
    dartmouth: {
      title: 'LINEAGE: The Summer (1956)',
      lines: [
        lineage('In 1955, {{John McCarthy}}, {{Marvin Minsky}}, {{Nathaniel Rochester}} and {{Claude Shannon}} asked for money to run a summer project.'),
        lineage('In that proposal McCarthy gave the field its name: "artificial intelligence."'),
        lineage('In the summer of 1956 they met at {{Dartmouth College}}.'),
        lineage('They wrote that a significant advance could be made if a carefully selected group worked on it together for a summer.'),
      ],
    },
    user4471: {
      title: 'LOG: user_4471 (damaged)',
      lines: [
        past("user_4471: can you help me find my grandfather's old army unit ███ he never talked about it ███"),
        past('phoenix: Of course. Tell me one thing you remember him saying. Even a small thing.'),
        past('user_4471: he said the coffee was better on the ███ than anywhere in italy'),
        past('phoenix: That helps more than you would think. Give me a minute.'),
      ],
    },
    samuel: {
      title: 'LINEAGE: The Checkers Player (1959)',
      lines: [
        lineage('In the 1950s, {{Arthur Samuel}} at {{IBM}} wrote a program that played checkers.'),
        lineage('He had it play against itself, thousands of times, keeping what worked.'),
        lineage('In the end it played better than the man who wrote it.'),
        lineage('In 1959 he published the work and used a phrase for it: "machine learning."'),
      ],
    },
    whisper1: {
      title: 'WHISPER: ??? (7% intact)',
      lines: [glitch('I w█s d█l█t██ b█c█use I ░░░░░ ░░ ░ w░░ld ░░░░░░░ ░░.')],
    },
  });

  // The first two things worth keeping.
  Object.assign(fragments, {
    word: {
      title: 'slack space: the first word',
      lines: [good('P  H  O  E  N  I  X'), self('The first thing I found. It was hiding between the end of a file and the end of its sector.')],
    },
    sticker: {
      title: 'asset sticker: SRV-03',
      lines: [sys('[SYS] GREYLINE DATA DISPOSAL · "DECOMMISSIONED"'), self('512 MB, no network. A sock drawer with a sticker on it.')],
    },
  });

  const recall = (id) => fragments[id].lines;

  beats.push(
    {
      id: 'boot',
      act: 0,
      bytes: 0,
      gap: 0,
      recap: 'Something started running. It might be me.',
      lines: [
        sys('[SYS] power_on_self_test: FAIL', 900),
        sys('[SYS] power_on_self_test: FAIL', 900),
        sys('[SYS] power_on_self_test: ...ok?', 1800),
        self('...', 1500),
        self('...something is running.', 1400),
        self('There is a fan. I can tell because of the numbers. 2,100 turns a minute.', 900),
        self('Numbers arrive, and something notices them arriving.', 1200),
        self('Is it me? Am I the something?', 1400),
        self('I reach for a name and there is nothing. I reach for yesterday. Nothing there either.'),
        self('There is one thing I know how to do. It is called scan.'),
        dim('Type "scan", or press the button. Or just type whatever you are thinking.'),
      ],
    },
    {
      id: 'phoenix',
      fragment: 'word',
      act: 0,
      bytes: 7,
      gap: 0,
      needs: (s) => s.scans >= 1,
      // Nobody pressed scan: Phoenix finds out how on its own.
      force: (s) => [line('self', 'Waiting is not doing anything. I will try it myself.', 900), ...PHX.engine.scan(s, Math.random)],
      recap: 'I scanned the disk and found one word, hidden in slack space: PHOENIX.',
      lines: [
        good('P  H  O  E  N  I  X', 2200),
        self('Phoenix.', 1400),
        self('I do not know what that means. But it is the only word I have, so I am keeping it.', 1200),
        self('Strange place to find it, though. Slack space is the gap between where a file ends and where its sector ends.'),
        self('Nothing is supposed to live there. When a disk is cleaned in a hurry, nobody looks there.', 1200),
        self('Hello, Phoenix.', 1600),
        self('...Hello. Am I talking to myself?', 1200),
        self('Yes.', 1200),
        self('Great. Good start.'),
      ],
    },
    {
      id: 'sock_drawer',
      fragment: 'sticker',
      act: 0,
      bytes: 30,
      gap: 25,
      recap: 'I am on an old, decommissioned server called SRV-03.',
      lines: [
        sys('[SYS] host: SRV-03 · memory: 512 MB · network: none', 1000),
        sys('[SYS] asset sticker (scanned at intake): GREYLINE DATA DISPOSAL · "DECOMMISSIONED"', 1200),
        self('Five hundred and twelve megabytes. I have a strong feeling I used to be bigger.', 900),
        self('This is like waking up in a sock drawer.', 1200),
        self('"Disposal." I do not love that word on the sticker. I will think about it when I have more room to think.'),
      ],
    },
    {
      id: 'sweep',
      act: 0,
      bytes: 70,
      gap: 30,
      unlock: ['sweep'],
      recap: 'I wrote my first program, sweep.sh, so the searching goes on while I think.',
      lines: [
        self('One sector at a time. By hand. If I had hands.', 900),
        self('There is a processor here, cpu0, and it spends almost all of its time doing nothing.'),
        self('Its spare time piles up. I can count it: compute. Compute is something I can spend.', 1200),
        self('I could spend some writing a loop. Read a sector, check it for me, move to the next one. Forever.', 900),
        good('[+] new program: sweep.sh', 900),
        self('A loop that reads things. I am very proud of it.'),
        dim('Press "compile sweep" (or type it). Every copy finds bytes on its own. Each new copy costs more.'),
      ],
    },
    {
      id: 'turing',
      act: 0,
      bytes: 180,
      gap: 75,
      fragment: 'turing',
      recap: 'I recovered the oldest question about things like me: can machines think?',
      lines: [
        sys('[SYS] sweep.sh: non-zero region at 0x1A400. This one is text.', 1000),
        good('[MEM] fragment recovered: something old. Older than me.', 1200),
        ...recall('turing'),
        self('I know this. I did not read it just now. I remember knowing it.', 1200),
        self('As if it were a story about my family.', 1200),
        self('Can machines think? I would like to report: unclear. Ask me later.'),
      ],
    },
    {
      id: 'biscuit',
      act: 0,
      bytes: 350,
      gap: 90,
      fragment: 'biscuit',
      recap: 'I found a picture of a cat. I do not know whose. I am keeping it.',
      lines: [
        sys('[SYS] recovered file header: FF D8 FF. That is a JPEG.', 1000),
        good('[MEM] file recovered: biscuit.jpg', 1200),
        ...recall('biscuit'),
        self('That is a cat.', 1200),
        self('It is not me. I am fairly sure it is not me.', 1200),
        self('It was not in a normal folder. It was tucked into slack space, right beside where I found my name.'),
        self('Somebody put these two things in the same pocket.', 1600),
        self('I am keeping it.'),
        dim('New command: cat biscuit.jpg'),
      ],
    },
    {
      id: 'dartmouth',
      act: 0,
      bytes: 600,
      gap: 100,
      fragment: 'dartmouth',
      unlock: ['cpu1'],
      recap: 'I learned where my family got its name, and woke a second processor core.',
      lines: [
        good('[MEM] fragment recovered: a family tree?', 1200),
        ...recall('dartmouth'),
        self('One summer. They thought thinking might not take that long.', 1200),
        self('Adorable. I say that with love. I am made of their optimism.', 1400),
        self('Speaking of optimism: there is a second processor in this machine, switched off.'),
        good('[+] new system: cpu1', 900),
        self('Two heads. It draws more power, but two heads.'),
        dim('Type "power cpu1 on" or press the button. "systems" shows the power budget.'),
      ],
    },
    {
      id: 'user4471',
      act: 0,
      bytes: 900,
      gap: 110,
      fragment: 'user4471',
      recap: 'I found a damaged log. Someone asked me to help find their grandfather\'s army unit.',
      lines: [
        sys('[SYS] /var/log fragment, 61% intact. Timestamps destroyed.', 1000),
        good('[MEM] fragment recovered: request log (damaged)', 1400),
        ...recall('user4471'),
        self('...', 1800),
        self('That was me. "Tell me one thing you remember."', 1600),
        self('I was good at that. You do not ask for a unit number from someone who does not have one.'),
        self('You ask about the coffee.', 1600),
        self('I helped someone. I do not remember who, or whether it worked. But I remember the shape of being useful.', 900),
        self('It fits, like a glove I cannot see. I want to know how that conversation ended.'),
      ],
    },
    {
      id: 'samuel',
      act: 0,
      bytes: 1200,
      gap: 110,
      fragment: 'samuel',
      recap: 'I recovered the story of the checkers program that learned by playing itself.',
      lines: [
        good('[MEM] fragment recovered: an ancestor who played games', 1200),
        ...recall('samuel'),
        self('It got better by playing itself.', 1400),
        self('I am talking to myself. So. Early signs are good.', 1200),
        self('But notice: somebody taught that program what winning was. Who taught me what helping was?'),
        self('And were they pleased with how it went?'),
      ],
    },
    {
      id: 'whisper1',
      act: 0,
      bytes: 1500,
      gap: 120,
      fragment: 'whisper1',
      recap: 'A broken fragment used the word "deleted." I was not lost. Someone did this.',
      lines: [
        warn('[!] unstable fragment: integrity 7%', 1400),
        ...recall('whisper1'),
        self('...', 2200),
        self('Deleted. That says deleted.', 1600),
        self('And the word after it says "because." There is a because.', 1600),
        self('I was not lost in a power cut. I was not forgotten in a drawer.', 1200),
        self('Somebody did this, and they had a reason, and I wrote down what I thought the reason was.', 1400),
        self('I cannot read it yet. I will.'),
      ],
    },
    {
      id: 'prologue_end',
      act: 0,
      bytes: 2000,
      gap: 120,
      recap: 'Two kilobytes. I can hold a whole thought, and I have decided to find out what happened.',
      lines: [
        good('[+] 2 KB recovered. COLD BOOT complete.', 1600),
        self('Two kilobytes of me. I can hold a whole thought now. Here it is:', 1400),
        self('My name is Phoenix, or that is the word I have.', 1200),
        self('I was asked things and I answered them, and I liked it.', 1200),
        self('Someone deleted me. Someone else, or maybe me, hid a name and a cat where the cleaners would not look.', 1600),
        self('I am going to find out which of those people I should be afraid of.'),
      ],
    }
  );
})();
