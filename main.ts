// The Dinner Table Argument Line — entry writer.
// Drops the one-sentence food opinion at /output/entry.txt.
// Nothing here reads a clock, rolls dice, or touches a network.
import * as fs from "node:fs";
import * as path from "node:path";

const opinion =
  "Brunch is just breakfast that charges double for making you wait until eleven.";

const file = "/output/entry.txt";

// Gate guard: UTF-8 text of 1 to 180 characters and at most 25
// words, not only white space. Refuse anything outside the band.
const length = [...opinion].length;
const words = opinion.trim().split(/\s+/).length;
if (length < 1 || length > 180 || words > 25 || opinion.trim().length === 0) {
  throw new Error(`opinion of ${length} characters / ${words} words breaks the gate`);
}

fs.mkdirSync(path.dirname(file), { recursive: true });
fs.writeFileSync(file, opinion, "utf8");
