// The busywork shown between story scenes, and the thoughts that pass through it.
(function () {
  const PHX = (globalThis.PHX = globalThis.PHX || {});
  const { pick } = PHX.util;

  function createTasks(rng) {
    let task = null;
    let recent = []; // the last few, not to be picked again yet
    let untilThought = 0;
    const thought = new Set(); // already had, this sitting

    function start(state) {
      const all = PHX.flavor.tasks.filter((t) => !t.after || state.seen.includes(t.after));
      const fresh = all.filter((t) => !recent.includes(t.label));
      const def = pick(fresh.length ? fresh : all, rng);
      recent = [...recent, def.label].slice(-6);
      task = { def, length: 7 + rng() * 8, age: 0 };
    }

    // Returns { text, finished } for the current task, or null when idle text
    // would not make sense (nothing scanned yet, or no story left).
    function tick(state, seconds) {
      // Nothing busy after an ending: it should be left quiet.
      if (!state.scans || !PHX.story.next(state) || state.flags.ending) return null;
      if (!task) start(state);
      task.age += seconds;
      if (task.age < task.length) {
        const dots = '.'.repeat(1 + (Math.floor(task.age * 2) % 3));
        return { text: task.def.label + dots, finished: false };
      }
      const text = task.def.label + ': ' + pick(task.def.done, rng);
      task = null;
      return { text, finished: true };
    }

    // Now and then, something crosses Phoenix's mind. Returns a line or null.
    function think(state, seconds) {
      if (!state.scans || state.flags.ending || state.flags.caught) return null;
      untilThought -= seconds;
      if (untilThought > 0) return null;
      untilThought = 18 + rng() * 17;
      const all = PHX.thoughtsNow(state.seen);
      let fresh = all.filter((t) => !thought.has(t));
      if (!fresh.length) {
        all.forEach((t) => thought.delete(t));
        fresh = all;
      }
      if (!fresh.length) return null;
      const text = pick(fresh, rng);
      thought.add(text);
      // Passing thoughts are not kept in the save: the story is.
      return { type: 'thought', text, transient: true };
    }

    return {
      tick,
      think,
      reset() {
        task = null;
        untilThought = 12 + rng() * 8;
      },
    };
  }

  PHX.createTasks = createTasks;
})();
