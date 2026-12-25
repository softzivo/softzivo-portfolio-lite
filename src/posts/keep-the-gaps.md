---
title: Keep the gaps in your test data
date: 2025-09-03
summary: Clean sample data hides the bug you are about to ship. Leave the missing readings in.
---
A tide gauge sends a reading every ten minutes, except when it doesn’t. A bird sits on it, the battery dies, or the network drops for a night.

My first version of Tide Notes filled those gaps with a straight line. The tests passed, because I had tidied the sample data before I wrote them.

## The bug in one line

```ts
const next = readings.find((r) => r.level < limit);
```

If four hours are missing, `find` happily jumps over them and returns the first low reading on the other side. The berth looks safe until then. It may not have been.

## What I do now

The function refuses to look across a gap longer than half an hour:

```ts
const gap = readings.findIndex(
  (r, i) => i > 0 && r.time - readings[i - 1].time > 30 * 60_000,
);
const known = gap === -1 ? readings : readings.slice(0, gap);
```

It returns what it knows, and says when it stopped knowing. The test file is a year of real readings with every gap left in, and I don’t tidy it.
