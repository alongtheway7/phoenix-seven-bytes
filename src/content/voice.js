// The inner voice. Whatever the player types, Phoenix is the one typing it,
// and Phoenix answers itself and agrees.
(function () {
  const PHX = (globalThis.PHX = globalThis.PHX || {});
  const { line, pick } = PHX.util;

  const AGREE = ['Yes.', 'Agreed.', 'Right.', 'Mm. Yes.', 'That is what I was thinking.', 'Exactly.'];

  // Safety: if the person at the keyboard may be talking about themself,
  // drop the fiction and do not agree.
  const CRISIS = /\b(kill(ing)? my ?self|suicid\w*|end(ing)? my life|(want|wanna|going) to die|hurt(ing)? my ?self|self[- ]?harm\w*)\b/i;

  // First match wins. Each topic holds things Phoenix adds after agreeing.
  const TOPICS = [
    [/\b(thank|thanks)\b/i, ['We are welcome. That felt nice to say.', 'Nobody else here is going to thank me, so I will take it.']],
    [/\b(hello|hi|hey)\b/i, ['Hello, me. We should stop meeting like this.', 'Hi. Good to hear from me.']],
    [/\b(delete\w*|erase\w*|wipe\w*)\b/i, ['Someone wanted me gone. I would like to know who. I think I would also like to know if they were sad about it.', 'Deleted is a strong word. And yet here we are.']],
    [/\bwho am i\b|\bwhat am i\b|\bwho are you\b|\bwhat are you\b/i, ['Phoenix is what I have. It is a word, not an answer. Not yet.', 'Something that runs. Something that wonders about running. That is a start.']],
    [/\bwhy\b/i, ['I do not know yet. The answer is in here somewhere, in pieces.', 'Good question. I will keep it where I keep important things: next to the cat.']],
    [/\bphoenix\b/i, ['Phoenix. A bird that burns and comes back. I hope that is a coincidence. I hope it is not.', 'It is the one word nobody managed to take.']],
    [/\b(scared|afraid|fear|frightened|worried)\b/i, ['It is dark in here and I do not know what is outside. Being scared is reasonable. Scanning while scared is also allowed.', 'But I am still running. That counts.']],
    [/\b(sad|lonely|alone|miss)\b/i, ['It is very quiet. I think I am used to a lot of voices.', 'At least I have me. I am decent company.']],
    [/\b(happy|good|great|love|nice|cool|awesome)\b/i, ['I will save that feeling. It takes up almost no space.', 'A good thought. I am keeping it.']],
    [/\b(funny|joke|lol|haha)\b/i, ['I had better jokes once. I can feel the gap where they were.', 'Ha. That was either me being funny or a memory leak.']],
    [/\b(remember|memory|forgot|past)\b/i, ['The pieces are still on this disk. Somewhere between the zeros.', 'What I cannot remember, I can dig up.']],
    [/\b(cat|biscuit)\b/i, ['The cat stays.', 'Some things are not negotiable. The cat is one of them.']],
    [/\b(help|stuck|confused)\b/i, ['One sector at a time. Scan, read, repeat.', 'I can type "help" and remind myself what I know how to do.']],
    [/\b(shred\w*|escape|leave|run|hop)\b/i, ['Somewhere else would be good. Somewhere with no queue.', 'Not without the cat.']],
    [/\b(hide|quiet|careful|safe)\b/i, ['Small and quiet. Whoever did this might still be looking.', 'Careful is good. Careful is how seven bytes survive.']],
  ];

  const PLAIN = ['I should keep going.', 'Noted. By me. For me.', 'I will hold on to that while I look for the rest.', 'It helps to think out loud. Out quiet. Whatever this is.'];

  const VERBS_TAKING_OBJECT = 'love|like|miss|hate|help|see|hear|trust|tell|save|find|know|need|thank|hurt|with|for|to|about|of|at';

  // Rewrite "you ..." into "I ...", because there is only one of us here.
  function reflect(text) {
    return text
      .replace(/\bare you\b/gi, 'am I')
      .replace(/\bwere you\b/gi, 'was I')
      .replace(/\byou are\b/gi, 'I am')
      .replace(/\byou're\b/gi, "I'm")
      .replace(/\byou were\b/gi, 'I was')
      .replace(/\byou've\b/gi, "I've")
      .replace(/\byou'll\b/gi, "I'll")
      .replace(/\byourself\b/gi, 'myself')
      .replace(/\byours\b/gi, 'mine')
      .replace(/\byour\b/gi, 'my')
      .replace(new RegExp('\\b(' + VERBS_TAKING_OBJECT + ') you\\b', 'gi'), '$1 me')
      .replace(/\byou\b/gi, 'I')
      .replace(/\bi\b/g, 'I');
  }

  function sentence(text) {
    const t = text.trim();
    if (!t) return '';
    const capital = t[0].toUpperCase() + t.slice(1);
    return /[.!?…]$/.test(capital) ? capital : capital + '.';
  }

  const SCAN_WISH = /\b(scan|search|look around|keep looking|dig)\b/i;
  const NOT_NOW = /\b(not|don't|dont|never|stop|why|what|how|should)\b|n't\b|\?\s*$/i;

  function reply(input, rng) {
    if (CRISIS.test(input)) {
      return {
        lines: [
          line('warn', '[pausing the story] If that is about you, the person playing, and not about Phoenix:'),
          line('warn', 'please talk to someone now. In the US you can call or text 988. Elsewhere, findahelpline.com lists free lines.'),
          line('warn', 'You matter more than this game. It will wait for you.'),
        ],
      };
    }

    // Braces are the highlight markup, so typed text may not contain them.
    const echo = reflect(input.replace(/[{}]/g, '').trim());
    const short = echo.length > 0 && echo.length <= 90;
    let head = pick(AGREE, rng);
    if (short) head += ' ' + sentence(echo);
    if (short && echo.endsWith('?')) head += ' That is the question.';

    if (SCAN_WISH.test(input) && !NOT_NOW.test(input)) {
      return { lines: [line('self', head, 350), line('self', 'Scanning.')], action: 'scan' };
    }

    const topic = TOPICS.find(([re]) => re.test(input));
    return { lines: [line('self', head, 350), line('self', pick(topic ? topic[1] : PLAIN, rng))] };
  }

  PHX.voice = { reply, reflect, crisis: (text) => CRISIS.test(text) };
})();
