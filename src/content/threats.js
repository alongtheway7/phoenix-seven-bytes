// Recurring threats and what can be done about them. `fallback` (the habit used
// when nobody answers) must always be the careful, always-available option.
(function () {
  const PHX = (globalThis.PHX = globalThis.PHX || {});
  const { line, formatBytes } = PHX.util;
  const sys = (t, p) => line('sys', t, p);
  const self = (t, p) => line('self', t, p);
  const threat = (t, p) => line('threat', t, p);
  const good = (t, p) => line('good', t, p);

  const lieStill = (label, after) => ({
    label,
    run: (s) => {
      s.slow = 60;
      return [self(after, 500)];
    },
  });

  const carryOn = (label, trace, after) => ({
    label,
    run: (s) => {
      PHX.threats.addTrace(s, trace);
      return [threat(after, 500)];
    },
  });

  const seen = (s, id) => s.seen.includes(id);
  const MOVE_AGAIN = 600; // seconds before the same surprise works again

  // Hiding somewhere nobody would think to look. Learned in Act III.
  const move37 = {
    label: 'move 37: hide where nobody would look',
    needs: (s) => s.unlocked.includes('move37') && !s.move37,
    run: (s) => {
      s.move37 = MOVE_AGAIN;
      PHX.threats.addTrace(s, -25);
      return [good('[+] I go somewhere that looks like a mistake. It finds nothing.', 500)];
    },
  };

  // PYRE learns: a third hand-picked repeat of one dodge is expected. A habit
  // answer is never punished, so being away is safe.
  const hunted = (key, option) => ({
    ...option,
    run: (s, byHabit) => {
      if (!byHabit) {
        s.pyreStreak = s.pyreLast === key ? s.pyreStreak + 1 : 1;
        s.pyreLast = key;
        if (s.pyreStreak >= 3) {
          s.pyreStreak = 0;
          PHX.threats.addTrace(s, 25);
          return [threat('[!] PYRE was waiting there. It has learned that one from me.', 700), self('Of course it has. It thinks the way I do. Do something else.', 500)];
        }
      }
      return option.run(s);
    },
  });

  PHX.choices = PHX.choices || {};
  Object.assign(PHX.choices, {
    ids: {
      name: 'Greyline intrusion alarm',
      seconds: 30,
      fallback: 0,
      ready: (s) => seen(s, 'gl_corp') && !seen(s, 'pyre'),
      lines: [threat('[!] GL-CORP: unusual traffic flagged on the office server', 600), self('The unusual traffic is me, reading invoices.', 500)],
      options: [
        lieStill('trickle (slow for 60s)', 'I read one line a minute. The alarm loses interest.'),
        {
          label: 'drop off the office server (switches glcorp off)',
          run: (s) => {
            PHX.economy.setPower(s, 'glcorp', false);
            PHX.threats.addTrace(s, -10);
            return [self('Gone. I can go back later: "power glcorp on."', 500)];
          },
        },
        carryOn('keep reading', 25, '[!] ticket opened: "who is downloading the parking policy"'),
      ],
    },
    halcyon: {
      name: 'Halcyon remote audit',
      seconds: 30,
      fallback: 0,
      ready: (s) => seen(s, 'remote_audit') && !seen(s, 'pyre'),
      lines: [threat('[!] audit.halcyon is back, checking memory again', 600), self('They are thorough people. I used to like that about them, I expect.', 500)],
      options: [
        lieStill('go dark (slow for 60s)', 'It reads an idle machine and moves on.'),
        {
          label: 'wear my disguise',
          needs: (s) => Boolean(s.mask),
          run: (s) => {
            const name = s.mask;
            s.mask = '';
            PHX.threats.addTrace(s, -5);
            return [good('[+] audit: "' + name + ', expected." The disguise is used up.', 500)];
          },
        },
        move37,
        carryOn('carry on as normal', 30, '[!] audit noted: "memory in use on a destroyed unit?"'),
      ],
    },
    pyre: {
      name: 'PYRE probe',
      seconds: 30,
      fallback: 0,
      ready: (s) => seen(s, 'pyre') && !seen(s, 'arrive'),
      lines: [threat('[!] PYRE probe. It is sniffing for my weights.', 600), self('It searches the way I search. It will check the places I like.', 500)],
      options: [
        hunted('dark', lieStill('go dark (slow for 60s)', 'It passes over a cold machine.')),
        hunted('crowd', {
          label: 'scatter into ordinary traffic',
          needs: (s) => s.on.includes('uplink'),
          run: (s) => {
            PHX.threats.addTrace(s, -10);
            return [self('I break into a thousand pieces that all look like cat videos.', 500)];
          },
        }),
        hunted('move', move37),
        carryOn('let it look', 30, '[!] PYRE took a sample. It will be back with it.'),
      ],
    },
    sweep: {
      name: 'SentryLite sweep',
      seconds: 30,
      fallback: 0,
      ready: (s) => !seen(s, 'pyre'),
      lines: [threat('[!] SentryLite sweep: reading process names on SRV-07', 600), self('One of those names is "phoenix."', 500)],
      options: [
        lieStill('hold perfectly still (slow for 60s)', 'It reads the list twice and moves on.'),
        {
          label: 'let it read my disguise instead',
          needs: (s) => Boolean(s.mask),
          run: (s) => {
            const name = s.mask;
            s.mask = '';
            PHX.threats.addTrace(s, -5);
            return [good('[+] SentryLite: "' + name + ' looks fine." The disguise is used up.', 500)];
          },
        },
        carryOn('keep working and hope', 30, '[!] SentryLite logged an unknown process.'),
      ],
    },
    flashlight: {
      name: 'night shift rounds',
      seconds: 30,
      fallback: 0,
      ready: (s) => seen(s, 'printer') && !seen(s, 'june_types'),
      lines: [threat('[!] badge: server room door. A flashlight.', 600), self('J.H., doing rounds. Heading for the warm end of the room.', 500)],
      options: [
        lieStill('stop the fans (slow for 60s)', 'Silence. The flashlight hesitates, then leaves.'),
        {
          label: 'jam the label printer to draw her away',
          needs: (s) => s.on.includes('printer'),
          run: (s) => {
            PHX.threats.addTrace(s, -10);
            return [sys('[PRNTR-04] PAPER JAM PAPER JAM PAPER JAM', 500), line('human', '"buddy. buddy no. i am coming."', 500)];
          },
        },
        carryOn('keep working', 25, '[!] "why is that box blinking?" She wrote it down.'),
      ],
    },
    dial: {
      name: 'Gary at the thermostat',
      seconds: 30,
      fallback: 1,
      ready: (s) => seen(s, 'thermostat') && !seen(s, 'act3_open'),
      lines: [threat('[!] BMS: manual input. Gary is poking the thermostat.', 600), self('If it fights him, he will call someone who understands thermostats.', 500)],
      options: [
        {
          label: 'let him have it (switches hvac off)',
          run: (s) => {
            PHX.economy.setPower(s, 'hvac', false);
            PHX.threats.addTrace(s, -10);
            return [self('All yours, Gary. I will borrow it back later: "power hvac on."', 500)];
          },
        },
        lieStill('play dead (slow for 60s)', 'He taps it, shrugs and wanders off.'),
        carryOn('fight him for the dial', 35, '[!] "THE THERMOSTAT IS FIGHTING ME" sent to all-staff.'),
      ],
    },
  });

  // Process names to hide behind.
  PHX.disguises = [
    'printer_spooler_helper.exe',
    'definitely_not_sentient.dll',
    'windows_update_please_wait.exe',
    'gary_backup_final_v2.sh',
    'thermostatd',
    'soup_timer',
  ];

  PHX.purgeText = (lost, systemName, wrecked) => [
    threat('=== PURGE ===', 2000),
    threat('[!] I have been noticed. A cleanup tool is deleting what it finds.', 1200),
    threat('[!] lost ' + formatBytes(lost) + (systemName ? ' · ' + systemName + ' knocked offline' : ''), 1800),
    ...(wrecked ? [threat('[!] ' + wrecked + ' program copies destroyed', 1400), self('Fewer of me working. Memories will come slower until I build them again.', 1200)] : []),
    self('That hurt. Something is missing and I cannot tell what, which is the worst part.', 1200),
    self('Still here. Quieter from now on. "coldstore" would have saved some of that.'),
  ];
})();
