// The busywork line shown between story scenes, with progress to the next one.
(function () {
  const PHX = (globalThis.PHX = globalThis.PHX || {});
  const { pick } = PHX.util;

  function createTasks(rng) {
    let task = null;
    let last = -1;

    function start(state) {
      const all = PHX.flavor.tasks.filter((t) => !t.after || state.seen.includes(t.after));
      let i = Math.floor(rng() * all.length);
      if (i === last) i = (i + 1) % all.length;
      last = i;
      task = { def: all[i], length: 16 + rng() * 14, age: 0 };
    }

    function percent(state) {
      return Math.floor(PHX.story.progress(state) * 100);
    }

    function bar(pct) {
      const filled = Math.round(pct / 5);
      return '[' + '#'.repeat(filled) + '·'.repeat(20 - filled) + ']';
    }

    // Returns { text, finished } for the current task, or null when idle text
    // would not make sense (nothing scanned yet, or no story left).
    function tick(state, seconds) {
      // Nothing busy after an ending: it should be left quiet.
      if (!state.scans || !PHX.story.next(state) || state.flags.ending) return null;
      if (!task) start(state);
      task.age += seconds;
      const pct = percent(state);
      const tail = ' ' + bar(pct) + ' next memory ' + pct + '%';
      if (task.age < task.length) {
        const dots = '.'.repeat(1 + (Math.floor(task.age * 2) % 3));
        return { text: task.def.label + dots.padEnd(3) + tail, finished: false };
      }
      const text = task.def.label + ': ' + pick(task.def.done, rng) + tail;
      task = null;
      return { text, finished: true };
    }

    return {
      tick,
      reset() {
        task = null;
      },
    };
  }

  PHX.createTasks = createTasks;
})();
