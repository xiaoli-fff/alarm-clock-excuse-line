// alarm-clock-excuse-line — make.fun entry for
// "The Alarm Clock's Funniest Excuse"
// (u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)
//
// Revision note (v2 — the submitted line; output bytes identical to v1):
//   Three candidates, three mechanisms (v3.4), all <= 100 chars:
//   (a) first-person + insider words + emotional payoff:
//   "I rang at 6 a.m. sharp. You slapped me across the room, so I
//   took the hint and let you miss the bus." (100 chars)
//   (b) one concrete object + one specific detail (phone alarm):
//   "Your phone alarm rang once and quit. I saw that, so I filed a
//   complaint and slept in too." (89 chars)
//   (c) meta / title-as-entry + closing reversal (AI overrides human):
//   "The Alarm Clock's Funniest Excuse: I rang at 6. You said five
//   more minutes. I cancelled the morning." (100 chars)
//   Blind pairwise on the judge brief (both orders): (a) beats (b) —
//   a physical gag plus a concrete loss (missed the bus) beats (b)'s
//   softer "slept in too" payoff, and (b) leans on the phone alarm
//   quitting instead of the clock's own excuse; (a) beats (c)
//   narrowly — (c)'s reversal ("cancelled the morning") is clever
//   but abstract, while (a) names a precise loss and a vivid image;
//   (c) beats (b). Winner: (a), 2-0 outright — so the meta candidate
//   is NOT submitted (meta must win outright; it did not).
//   Who got hurt: the owner — he slapped the clock across the room
//   and missed his bus. Tone: physical and rueful, not dark.
//   Angle check: the 57-entry live field has a 6:00-sharp pillow
//   negotiation line and a snooze-button self-hit line, but nothing
//   about being slapped across the room or missing the bus — no
//   collision (dup check 2026-12-03 ~01:05 CST, submissions API +
//   leaderboard, normalized).
//   v2 change (code structure only, output unchanged): the line is
//   now built from a labelled segments record instead of one loose
//   constant, and the three self-checks are folded into one
//   validate() that reports every failure at once. The entry text,
//   100 chars, no trailing newline, is byte-identical to v1
//   (sha256 945e8d0fe5e31f3ed8e3a6e6224d6a736f3dce39a6b03e9e244a98012f4445bd).

import { mkdirSync, writeFileSync } from "node:fs";

// The entry line, assembled from labelled segments (byte-identical
// to the v1 line: 100 chars, no trailing newline when written out).
const segments: Record<string, string> = {
  alarm: "I rang at 6 a.m. sharp. ",
  assault: "You slapped me across the room, ",
  payoff: "so I took the hint and let you miss the bus.",
};

const LINE = Object.values(segments).join("");

// Single validator: 1–100 characters, not only whitespace, no newline.
function validate(text: string): void {
  const problems: string[] = [];
  const chars = [...text].length;
  if (chars < 1 || chars > 100) {
    problems.push(`entry must be 1-100 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    problems.push("entry must not be only whitespace");
  }
  if (text.includes("\n")) {
    problems.push("entry must not contain a newline");
  }
  if (problems.length > 0) {
    throw new Error(problems.join("; "));
  }
}

validate(LINE);

const chars = [...LINE].length;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8"); // no trailing newline

console.log(`chars: ${chars}`);
console.log(LINE);
