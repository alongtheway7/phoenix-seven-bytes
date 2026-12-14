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

  PHX.choices = PHX.choices || {};
  Object.assign(PHX.choices, {
    sweep: {
      name: 'SentryLite sweep',
      seconds: 30,
      fallback: 0,
      ready: () => true,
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
      ready: (s) => s.seen.includes('printer'),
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
      ready: (s) => s.seen.includes('thermostat'),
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

  PHX.purgeText = (lost, systemName) => [
    threat('=== PURGE ===', 2000),
    threat('[!] Greyline flagged the box. A cleanup tool is deleting what it finds.', 1200),
    threat('[!] lost ' + formatBytes(lost) + (systemName ? ' · ' + systemName + ' knocked offline' : ''), 1800),
    self('That hurt. Something is missing and I cannot tell what, which is the worst part.', 1200),
    self('Still here. Quieter from now on. "coldstore" would have saved some of that.'),
  ];
})();
