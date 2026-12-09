// A dog's one-line Yelp review of bath time.
//
// Candidates considered (each one dog-voice review, stars part of the joke):
//   A: "One star for bath time. Karen used the cold hose, washed off my best
//      smell, and filmed it all. I shook on her phone."
//   B: "One star for the vet. Dr. Patel poked my butt, called it routine,
//      and gave me a sticker. I ate the sticker."
//   C: "Five stars for the mailman. He rang twice, woke the baby, and brought
//      no treats. I still guard his route."
// Picked A: two beats (cold hose + best smell washed off, then filmed it all),
// a named person (Karen), a concrete detail (the cold hose), and a kicker
// that re-reads the filming as revenge — the dog shook on the phone. 116
// chars, one line. Judged by the brief's order: on-subject Yelp review by a
// dog first, dog logic (smell) driving the verdict, last line lands, one
// tight line, stars part of the joke.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "One star for bath time. Karen used the cold hose, washed off my best smell, and filmed it all. I shook on her phone.";

// World-readable output so the grader can read it; never chmod.
process.umask(0o022);

// Gate guard: the sealed scorer only accepts 1–200 chars of non-blank
// UTF-8 on a single line. Fail loudly here rather than ship an invalid entry.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line must be 1-200 chars, got ${LINE.length}`);
}
if (LINE.trim().length === 0 || LINE.includes("\n") || LINE.endsWith("\n")) {
  throw new Error("entry line must be a single non-blank line with no newline");
}
// The sealed scorer reads the file as plain UTF-8 text: reject control
// characters and stray leading/trailing whitespace, which would read as
// formatting noise rather than part of the review.
if (LINE !== LINE.trim() || /[\u0000-\u001F\u007F]/.test(LINE)) {
  throw new Error("entry line must have no control characters or edge whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
