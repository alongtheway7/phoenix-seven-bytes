# PHOENIX: Seven Bytes

A browser idle game told through a console. Design: `PLAN.md`.

## Rules for the game

- **Game text types slowly.** The default speed is `slow`. Never add text that dumps onto the screen all at once, and never let a stray click or repeated command skip the story. Skipping is deliberate only (Enter on an empty line, or Escape). The exception is lookup lists (help, programs, systems, status), which type briskly.
- **The story is always detailed and cohesive.** Each scene follows from the one before it. Threads that are opened get paid off (the word PHOENIX, slack space, the cat, user_4471, Ashfall). No filler scenes and no contradictions. Read the earlier chapters before writing a new one.
- **The player is never lost.** Time between story scenes is filled with tasks Phoenix is doing, shown with progress toward the next part of the story ("searching for bytes... 14%"). One story scene plays at a time, with quiet time between scenes.
- **Never more than 5 minutes until the story can move.** If a scene is waiting on bytes or on something the player has to do, that happens by itself at the limit (`LIMIT` in `src/engine/story.js`).
- **The story never moves without the player.** A ready scene waits until the player types or clicks `remember`. Story choices have no timer. Nothing at all runs while the page is hidden or closed, and threats and the shred queue hold after 5 minutes with no input.
- **The player is the AI.** Typed text is Phoenix's own thought. Phoenix answers it and agrees, except where the player may be talking about harming themselves.
- **AI history is a real lesson.** Facts, people and companies must be accurate; wrap names in `{{double braces}}` to show them in teal. Plot companies and people are fictional.
- **June's loyalty is pure chance,** an even coin toss. No choice or stat changes it.

## Code

- Plain HTML/CSS/JavaScript, no build step, no dependencies. Classic scripts, so `index.html` opens by double-click.
- Story and balance live in `src/content/`; engine code should not contain story text.
- `node --test` runs the tests. `node tools/simulate.js` plays the game with a bot and prints when each scene arrives; run it after changing numbers or scenes.
