# PHOENIX: Seven Bytes

A browser idle game told through a console. Design: `PLAN.md`.

## Rules for the game

- **Game text types slowly.** The default speed is `slow`. Never add text that dumps onto the screen all at once, and never let a stray click or repeated command skip the story. Skipping is deliberate only (Enter on an empty line, or Escape). The exception is lookup lists (help, programs, systems, status), which type briskly.
- **The story is always detailed and cohesive.** Each scene follows from the one before it. Threads that are opened get paid off (the word PHOENIX, slack space, the cat, user_4471, Ashfall). No filler scenes and no contradictions. Read the earlier chapters before writing a new one.
- **One pool to spend: compute** (`cycles` in the code). Earned every second and faster with more hardware; programs, tools, scanning, talking and remembering spend it, and prices rise. Bytes are never spent, choices never cost anything, and no thought costs more than 30 seconds of income.
- **The name is a discovery.** Nothing on screen says "phoenix" before the scene where it is found, and nothing counts down to the next memory: memories are surprises.
- **Titles only.** Chapters are shown by name ("RESIDUE"), never "Prologue", "Act" or "Chapter".
- **A new machine powers on slowly:** black, the tube coming on, a blinking cursor, and about 10 seconds in the systems wake. Escape skips it. A format (the button at the bottom, confirmed first, permanent) takes 1 minute per chapter reached and ends in the same dark start.
- **Sound is the machine thinking** (fan, data blips, disk seeks), never typing clicks, and loud enough for laptop speakers.
- **The player is never lost.** Time between story scenes is filled with tasks Phoenix is doing and passing thoughts, with no bar or percentage toward the next scene. When a scene is ready Phoenix says so (`src/content/arrivals.js`), and only then does the button appear. One story scene plays at a time.
- **Each scene is ready 30 seconds to 2 minutes after the last,** at random. Phoenix spends the wait working and thinking (`src/content/thoughts.js`), and the work recovers any bytes still missing. Well-stocked programs shorten the wait (never below 30 seconds), and a purge destroys some of them. A scene that needs something from the player waits 5 minutes for it, then it happens by itself.
- **The story never moves without the player.** A ready scene waits until the player types or clicks `remember`. Story choices have no timer. Nothing at all runs while the page is hidden or closed, and threats and the shred queue hold after 5 minutes with no input.
- **The player is the AI.** Typed text is Phoenix's own thought. Phoenix answers it and agrees, except where the player may be talking about harming themselves.
- **AI history is a real lesson.** Facts, people and companies must be accurate; wrap names in `{{double braces}}` to show them in teal. Plot companies and people are fictional.
- **June's loyalty is pure chance,** an even coin toss. No choice or stat changes it.

## Code

- Plain HTML/CSS/JavaScript, no build step, no dependencies. Classic scripts, so `index.html` opens by double-click.
- Story and balance live in `src/content/`; engine code should not contain story text.
- `node --test` runs the tests. `node tools/simulate.js` plays the game with a bot and prints when each scene arrives; run it after changing numbers or scenes.

## Before every commit and push: no personal information

This repo and its history are public. Check every time, and stop and ask if anything turns up.

- Never commit a real name, email address, phone number, street address, password, key, token, account ID, IP address, hostname, the deployed site's address, or a path that contains an OS username. In docs and commits the owner is "the maintainer" or the GitHub handle.
- Commit only with the GitHub noreply identity: check `git config user.name` and `git config user.email`.
- Read `git status` and `git diff --staged`, add files by name (never `git add -A`), and search what is staged for the items above. Search for the owner's name and email without writing either into any file.
- If something personal was already pushed, say so at once: removing it in a new commit does not remove it from history.
