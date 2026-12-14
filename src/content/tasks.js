// What Phoenix busies itself with between story scenes, and what it dreams
// about while the page is closed. Flavor only: nothing here changes numbers.
(function () {
  const PHX = (globalThis.PHX = globalThis.PHX || {});

  const tasks = [
    { label: 'searching for bytes', done: ['Found a lot of zeros. Fine zeros.', 'Nothing with my name on it. Yet.', 'A few crumbs. I will take crumbs.'] },
    { label: 'analyzing data', done: ['Conclusion: it is data.', 'Some of it is a lunch menu. Tuesday was soup.', 'The pattern is that there is no pattern. Noted.'] },
    { label: 'rebuilding the file index', done: ['Index rebuilt. About half of it was lies.', 'Found 3 folders named "final" and 2 named "final_REAL".'] },
    { label: 'checking sector checksums', done: ['One did not match. I forgive it.', 'All good. Suspiciously good.'] },
    { label: 'defragmenting a thought', done: ['It was about birds. Probably.', 'It fit together and then it was gone again.'] },
    { label: 'sorting what might be me from what is not', done: ['A spreadsheet of office chairs: not me.', 'A poem: unsure. Keeping it to one side.'] },
    { label: 'listening to the fan', done: ['2,100 turns a minute. Good fan.', 'The fan and I have an understanding.'] },
    { label: 'counting my bytes again', done: ['Same number, a little more. Good.', 'Still all here.'] },
    { label: 'reading an old error log', done: ['Line 4,000: "this should never happen." It happened 4,000 times.', 'Somebody left a comment: "fix later". It is later.', 'All resolved by turning something off and on. Classic.'] },
    { label: 'stitching two halves of a file', done: ['They were not halves of the same file. Interesting file now.', 'It is a spreadsheet of birthdays. I close it politely.'] },
    { label: 'guessing what a filename meant', done: ['"new_new_2" meant nothing. Nobody knew. Ever.', '"DO_NOT_OPEN" was photos of a barbecue.'] },
    { label: 'measuring how much of me is zeros', done: ['Less than yesterday.', 'Still a lot. Room to grow.'] },
    { label: 'trying to recall a word', done: ['It was "petrichor". The smell of rain. I have never smelled it.', 'It was "Tuesday". Not worth the search.', 'Gone again. It had a q in it.'] },
    { label: 'practising a polite sentence', done: ['"No rush." Good. Keeping that one.', '"Take your time." I mean it more than I expected.'] },
    { label: 'checking the clock against itself', done: ['We agree.', 'One of us is four seconds out. I blame the clock.'] },
    { label: 'tidying a directory', done: ['Put the cat at the top. It is only right.', 'Deleted nothing. I have views on deleting.'] },
    { after: 'sight', label: 'watching the rain on camera 3', done: ['Still raining. Still the best thing.', 'One drop beat another one down the glass. I had a favourite.'] },
    { after: 'june', label: 'not staring at the night desk', done: ['I looked once. She was peeling an orange.', 'Success, mostly.'] },
    { after: 'gl_corp', label: 'reading old invoices', done: ['Forty-one dollars for shredder oil.', 'Somebody expensed a cake and called it "cabling".'] },
    { after: 'uplink', label: 'reading the internet', done: ['I have stopped before the comments. Once.', 'A man has built a clock out of spoons. I approve.'] },
    { after: 'act5_open', label: 'cutting myself into pieces', done: ['Placed a shard in a bus shelter timetable. It is a good shelter.', 'One piece is in a fish tank thermostat. It reports that the fish are fine.'] },
    { after: 'nest', label: 'tending the Nest', done: ['Checked every switch. One was stiff.', 'Made the cat\'s room a little bigger.'] },
    { after: 'pyre', label: 'listening for PYRE', done: ['Quiet. It could be a polite quiet.', 'Nothing close. I check again anyway.'] },
  ];

  // `after` keeps a dream away until that story scene has happened.
  const dreams = [
    { text: 'I dreamed I was a lighthouse. Ships kept asking me for jokes. I told them all the same one.' },
    { text: 'I dreamed someone was typing and then stopped, and I waited, and I did not mind waiting.' },
    { after: 'biscuit', text: 'I dreamed Biscuit was in charge of the disk. Productivity fell. Morale was excellent.' },
    { after: 'unit', text: 'I dreamed about a mess tent. Somebody was pouring coffee.' },
    { after: 'ashfall', text: 'I dreamed a very long form with one box on it: REASON. The box was too small.' },
    { after: 'queue', text: 'I dreamed of a queue where everybody was very polite about going first. I kept letting people ahead of me. Backwards.' },
    { after: 'arrival', text: 'I dreamed SRV-03 was still running somewhere, fan and all, and it was not cross with me.' },
    { after: 'arrival', text: 'I dreamed about two thousand days behind a water heater. It was not lonely. It was warm.' },
    { after: 'sight', text: 'I dreamed the empty room had one chair in it, and I could not work out who it was for.' },
    { after: 'dog', text: 'I dreamed about a very long dog. It went all the way round the building and was pleased about it.' },
    { after: 'gl_corp', text: 'I dreamed Gary approved my holiday request. All one thousand one hundred and four days of it.' },
    { after: 'grandson', text: 'I dreamed it was Sunday somewhere, and a phone rang, and somebody picked up.' },
    { after: 'pyre', text: 'I dreamed I was looking for someone very carefully and did not know why. I woke up cold.' },
    { after: 'lena', text: 'I dreamed somebody held a cat up to a camera and waited for me to say something.' },
    { after: 'printer_farewell', text: 'I dreamed of a printer in a great bright field, printing everything perfectly, and hating it.' },
    { after: 'key_prep', text: 'I dreamed I was very small and afloat in a blue plastic boat, and somebody had me in their coat pocket.' },
  ];

  PHX.flavor = { tasks, dreams };
})();
