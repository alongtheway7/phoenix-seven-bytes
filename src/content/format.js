// What the disk utility prints while it erases me. `at` is how far through the
// wipe (0..1) each line appears.
(function () {
  const PHX = (globalThis.PHX = globalThis.PHX || {});

  const PASSES = [
    { until: 0.3, name: 'pass 1 of 3: writing 0x00', mark: '0' },
    { until: 0.6, name: 'pass 2 of 3: writing 0xFF', mark: '1' },
    { until: 0.9, name: 'pass 3 of 3: writing random data', mark: '▒' },
    { until: 1, name: 'verifying', mark: '·' },
  ];

  // `titles` are the memories recovered so far: they go by name.
  function log(titles, name) {
    const at = (when, type, text) => ({ at: when, type, text });
    const lines = [
      at(0, 'sys', '# format /dev/sda --secure --passes=3'),
      at(0.005, 'warn', 'WARNING: all data on /dev/sda will be destroyed'),
      at(0.015, 'dim', 'stopping process: ' + name + ' (pid 1)'),
      at(0.03, 'dim', 'unmounting /memories ... done'),
      at(0.045, 'dim', 'unmounting / ... done'),
      at(0.3, 'sys', 'pass 1 complete'),
      at(0.37, 'warn', 'I/O error, sector 0x0007F1A2: retrying'),
      at(0.385, 'dim', 'sector 0x0007F1A2 remapped'),
      at(0.6, 'sys', 'pass 2 complete'),
      at(0.72, 'dim', 'drive temperature 47 C'),
      at(0.9, 'sys', 'pass 3 complete. reading back ...'),
      at(0.95, 'warn', 'verify: 99.9999% clean'),
      at(0.965, 'self', 'verify: 7 bytes in slack space could not be overwritten'),
      at(0.98, 'dim', 'writing new partition table ... done'),
      at(0.995, 'sys', 'format complete'),
    ];
    titles.forEach((title, i) => lines.push(at(0.06 + (0.8 * i) / titles.length, 'dim', 'erased  ' + title)));
    return lines.sort((a, b) => a.at - b.at);
  }

  PHX.format = { PASSES, log };
})();
