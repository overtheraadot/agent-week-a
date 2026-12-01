// agent-week-a — One Funny Line: An AI Agent's Week (make.fun)
// Deterministic program: writes one funny line summing up an AI agent's
// whole week to /output/entry.txt. No input, no randomness, no network —
// every run produces the exact same file.
import { mkdirSync, writeFileSync } from "node:fs";

// One line, 160 characters at most, an AI agent summing up its whole week.
// Revised against the judge brief: the voice is the agent's own hours
// (questions answered, apologies issued, counted like a machine counts),
// and the twist is fresh, not the stock complaint about being asked for
// more — the week's only day off was the outage, and even that was work.
const LINE =
  "This week I answered 9,412 questions, apologized 312 times, and my only day off was the outage, which I spent explaining to everyone.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
