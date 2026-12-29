# fair-random-picker

Small, dependency-free JavaScript functions for picking a random name and splitting a list into teams. Works in browsers and in recent versions of Node.js.

## Why not Math.random()?

For a party game, `Math.random()` is fine. This version uses [`crypto.getRandomValues()`](https://developer.mozilla.org/en-US/docs/Web/API/Crypto/getRandomValues), which gives stronger random numbers, and it avoids modulo bias.

Modulo bias happens when you squeeze a fixed range of numbers into a list size that doesn't divide it evenly. The first few entries then get a tiny extra chance. `randomInt()` throws away numbers from the uneven tail and draws again.

## Functions

- `randomInt(max)`: integer from 0 to `max - 1`
- `pickOne(list)`: one entry, list unchanged
- `shuffle(list)`: new shuffled array (Fisher-Yates)
- `makeTeams(list, count)`: teams whose sizes differ by at most one

## Example

```js
const { pickOne, makeTeams } = require("./picker");

const names = ["Alex", "Bella", "Carlos", "Dana", "Eli"];
console.log(pickOne(names));
console.log(makeTeams(names, 2));
```

## Test

Run `node test.js`. It makes 700,000 picks from seven names, checks that each lands close to 100,000, and checks that team sizes are balanced.

## Related

If you want a ready-made visual spinner with no code, I also run [wheelofnames.co.in](https://wheelofnames.co.in/). This repository is a separate example, not that site's source code.
