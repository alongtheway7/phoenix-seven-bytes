// Notices achievements as they are earned.
(function () {
  const PHX = (globalThis.PHX = globalThis.PHX || {});
  const { line } = PHX.util;

  // Returns the lines for at most one new achievement, or null.
  function check(state) {
    const found = PHX.achievements.find((a) => !state.achievements.includes(a.id) && a.test(state));
    if (!found) return null;
    state.achievements.push(found.id);
    return [line('ember', '[*] achievement: ' + found.name + ' (' + found.desc + ')', 400)];
  }

  PHX.awards = { check };
})();
