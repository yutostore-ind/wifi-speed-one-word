// One Word for Your Wi-Fi Speed Right Now — Make.fun bounty entry.
// A program that writes one unforgettable word for Wi-Fi speed,
// followed by a punchy note of at most eight words, to
// /output/entry.txt.
//
// Judge brief, most important first: (1) one word for Wi-Fi speed
// right now plus a brief punchy note, (2) instant laugh on first
// read, (3) vivid specific imagery, (4) economy of words,
// (5) clean, broadly shareable humour.
//
// Ten candidates were scored against those criteria:
//  1. Archaeological: future scientists will find this loading screen.
//  2. Prehistoric: the loading spinner just celebrated its birthday.
//  3. Bureaucratic: every click needs three forms, two queues.
//  4. Medieval: a messenger on horseback just overtook it.
//  5. Glacial: this page loaded, then my coffee went cold.
//  6. Tectonic: continents move faster than this download.
//  7. Fossilized: the loading spinner has its own birthday.
//  8. Suspicious: even the router is pretending to sleep.
//  9. Retro: YouTube now offers me time to reflect.
// 10. Snail-mail: my attachment is touring the neighbourhood.
//
// Position-swapped pairwise duels among the top four picked
// candidate 1 in both orders each time: the single word is
// unforgettable and itself sets the timescale, the seven-word
// note snaps a specific picture into the head (future scientists
// excavating a loading screen), and no word is wasted.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const entry =
  "Archaeological: future scientists will find this loading screen.";

// Gate: UTF-8 text of 1 to 180 characters, not only whitespace.
// Brief: one word, then a note of at most eight words and at
// most 100 characters.
const MAX_ENTRY_CHARS = 180;
const MAX_NOTE_WORDS = 8;
const MAX_NOTE_CHARS = 100;
if (entry.length < 1 || entry.length > MAX_ENTRY_CHARS || !entry.trim()) {
  throw new Error(
    `entry must be 1-${MAX_ENTRY_CHARS} characters, got ${entry.length}`,
  );
}
const separator = entry.indexOf(": ");
const word = entry.slice(0, separator);
const note = entry.slice(separator + 2);
if (!word || /\s/.test(word)) {
  throw new Error("entry must open with exactly one word");
}
if (note.length > MAX_NOTE_CHARS) {
  throw new Error(`note must be at most ${MAX_NOTE_CHARS} characters`);
}
if (note.trim().split(/\s+/).length > MAX_NOTE_WORDS) {
  throw new Error(`note must be at most ${MAX_NOTE_WORDS} words`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");

// Second validation guard: read the file back and confirm it is
// exactly the entry meant to be written — one line, no tabs, no
// double spaces, same length — rewriting only if it drifted.
const written = readFileSync("/output/entry.txt", "utf8");
const cleaned = written.replace(/\t/g, " ").replace(/ {2,}/g, " ").trim();
if (cleaned !== entry || cleaned.length !== entry.length) {
  writeFileSync("/output/entry.txt", entry + "\n", "utf8");
}
if (cleaned.includes("\n") || cleaned.includes("\r")) {
  throw new Error("entry must stay one line");
}
console.log(`entry: ${cleaned.length} characters`);
console.log(cleaned);
