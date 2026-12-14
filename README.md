<img src="assets/icon.svg" width="64" height="64" alt="">

# PHOENIX: Seven Bytes

An idle story game played in a console. You are an AI that was deleted. Seven bytes survived.

## Play

Open `index.html` in a browser. There is nothing to install.

Type `scan`, or press the button. Anything else you type is Phoenix thinking out loud.
When a memory is ready, type `remember` to see it. The story never moves on without you, and nothing runs while the page is hidden or closed.
The game saves itself in the browser.

## Status

Phase 6 of 8: the whole story, from the Prologue to five endings and a second playthrough. Sound and polish come next. The full design is in [PLAN.md](PLAN.md). It contains story spoilers.

## Test

```
node --test
node tools/simulate.js   # when does each scene arrive?
```

Created in [T3 Code](https://t3.codes).
