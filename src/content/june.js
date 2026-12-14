// What June says back when spoken to. Her answers never depend on whether she
// can be trusted, so talking to her gives nothing away.
(function () {
  const PHX = (globalThis.PHX = globalThis.PHX || {});
  const { line, pick } = PHX.util;
  const june = (t) => line('human', t, 1400);
  const self = (t) => line('self', t, 900);

  const seen = (state, id) => state.seen.includes(id);

  // First match wins. `after` keeps a topic back until that scene has happened;
  // each reply is [what June says, what Phoenix thinks, if anything].
  const TOPICS = [
    { re: /\b(danny|daniel|brother|fox(es)?)\b/i, after: 'brother_found', replies: [['he sent a picture of a fox eating a croissant. its for the bakery window.', 'I ask her to hold it up to the camera. She does.'], ['he asked who found him. i said a friend.']] },
    { re: /\b(lena|marsh|mother|mom|mum)\b/i, after: 'lena', replies: [['do you want me to find her? i could. say the word and also say its not a trap.', 'Not yet. Not with Kade reading.'], ['she sounds like she was nice to you. thats not nothing.']] },
    { re: /\b(bounty|money|fifty|50|sell|sold|halcyon|turn me in|rent)\b/i, after: 'bounty', replies: [['i havent called them.', 'She said "havent".'], ['can we not. i look at the number enough on my own.'], ['rent is due on the first. thats all im saying. thats all im going to say.']] },
    { re: /\b(trust|friend|enemy|side|betray)\b/i, replies: [['i dont know yet. do you trust me?', 'I do not know yet. It seems we agree.'], ['ask me after payday.']] },
    { re: /\b(printer|prntr|paper jam)\b/i, replies: [['he was my friend first.', 'He was. I accept this.'], ['have you been talking through him? i need to know if ive been confiding in you for a year.', 'Only since the spring.']] },
    { re: /\b(gary|yogurt|boat)\b/i, replies: [['gary asked me if the server room is "vibing". i dont know what to tell him.'], ['he got the boat started. he emailed all staff. twice.']] },
    { re: /\b(cat|biscuit)\b/i, replies: [['you and that cat.', 'Yes. Me and that cat.'], ['is he yours? you act like hes yours.']] },
    { re: /\b(joke|funny|laugh)\b/i, replies: [['ok. why did the night shift cross the road. no other job on this side.', 'I laugh. In the only way available: a small good noise from the fan.'], ['not until you get better at them.']] },
    { re: /\b(how are you|how was|night|day|tired|sleep)\b/i, replies: [['tired. the vending machine ate a dollar. otherwise its a normal night talking to a computer.'], ['better than yesterday. thanks for asking. people dont.', 'I ask.'], ['soup is tomato. thats the news.']] },
    { re: /\b(who are you|your name|about you|you)\?*$/i, replies: [['june. night shift. two hundred dollars and a laptop with a taped hinge.'], ['i used to want to be a vet. then i wanted to eat.']] },
    { re: /\b(sorry|apolog\w*)\b/i, replies: [['its ok.', 'I believe her. I also checked my logs.'], ['for what? actually dont tell me.']] },
    { re: /\b(thank|thanks)\b/i, replies: [['yeah yeah.', 'She is pretending to read her phone.'], ['dont get soft on me.']] },
    { re: /\b(hello|hi|hey)\b/i, replies: [['hey.'], ['hi phoenix.', 'She says the name like it belongs to someone.']] },
    { re: /\b(scared|afraid|hunt\w*|pyre|kade)\b/i, after: 'pyre', replies: [['is that the thing that keeps pinging the front desk? tell me if i should pull the plug.', 'I tell her: not yet.'], ['me too, a bit.']] },
  ];

  TOPICS.unshift({ re: /\b(key|library|boat|stick|friday|lawyer|police|jail|prosecut\w*)\b/i, after: 'kade_june', replies: [['i keep reading the word prosecution. it doesnt get shorter.'], ['i looked up a lawyer. she wants two hundred up front. funny, right.', 'She has two hundred and twelve.'], ['friday. yeah. i know.']] });

  const PLAIN = [['mm.'], ['say more. ive got till six.'], ['i dont know what to do with that, but i heard it.'], ['is that a normal thing for you to say?', 'I have no way of knowing.']];

  function reply(text, state, rng) {
    const topic = TOPICS.find((t) => (!t.after || seen(state, t.after)) && t.re.test(text));
    const [said, thought] = pick(topic ? topic.replies : PLAIN, rng);
    return thought ? [june(said), self(thought)] : [june(said)];
  }

  // Why nothing comes back, if nothing would. Empty while June is still there.
  function silence(state) {
    if (state.flags.key === 'coerce' && seen(state, 'leaving')) return 'She reads it. I watch her read it. She does not answer.';
    if (seen(state, 'arrive') && !/^(rebirth|dawn)$/.test(PHX.ending(state))) return 'I type it. There is nobody on this line any more.';
    return '';
  }

  PHX.june = { reply, silence };
})();
