// Fair random picking in plain JavaScript. No dependencies.

// Unbiased integer from 0 to max - 1.
function randomInt(max) {
  if (!Number.isInteger(max) || max < 1 || max > 2 ** 32) {
    throw new RangeError("max must be an integer from 1 to 2^32");
  }
  const limit = Math.floor(2 ** 32 / max) * max;
  const buf = new Uint32Array(1);
  do {
    globalThis.crypto.getRandomValues(buf);
  } while (buf[0] >= limit); // reject the uneven tail
  return buf[0] % max;
}

// Pick one entry. The list is not changed.
function pickOne(list) {
  if (list.length === 0) throw new Error("list is empty");
  return list[randomInt(list.length)];
}

// Fisher-Yates shuffle. Returns a new array.
function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Split into teams whose sizes differ by at most one.
function makeTeams(list, count) {
  if (!Number.isInteger(count) || count < 1) throw new RangeError("count must be 1 or more");
  const teams = Array.from({ length: count }, () => []);
  shuffle(list).forEach((name, i) => teams[i % count].push(name));
  return teams;
}

if (typeof module !== "undefined") module.exports = { randomInt, pickOne, shuffle, makeTeams };
