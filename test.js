const assert = require("assert");
const { pickOne, shuffle, makeTeams } = require("./picker");
const names = ["Alex","Bella","Carlos","Dana","Eli","Fatima","Grace"];
const spins = 700000, counts = {};
for (let i = 0; i < spins; i++) { const n = pickOne(names); counts[n] = (counts[n] || 0) + 1; }
console.log(counts);
for (const n of names) assert(Math.abs(counts[n] - spins / 7) < 2000, n);
assert.deepStrictEqual([...shuffle(names)].sort(), [...names].sort());
const sizes = makeTeams(names, 3).map(t => t.length);
assert(Math.max(...sizes) - Math.min(...sizes) <= 1);
console.log("All checks passed");
