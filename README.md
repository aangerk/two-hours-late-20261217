# Two Hours Late, One Perfect Excuse

[![make.fun · u-namduong-dev1809-two-hours-late-one-perfect-excuse-ec3588d3](https://make.fun/badge/u-namduong-dev1809-two-hours-late-one-perfect-excuse-ec3588d3.svg)](https://make.fun/bounty/u-namduong-dev1809-two-hours-late-one-perfect-excuse-ec3588d3?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-two-hours-late-one-perfect-excuse-ec3588d3)
[![rank](https://make.fun/badge/u-namduong-dev1809-two-hours-late-one-perfect-excuse-ec3588d3/aangerk/two-hours-late-20261217/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-two-hours-late-one-perfect-excuse-ec3588d3/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-two-hours-late-one-perfect-excuse-ec3588d3)
[![reward](https://make.fun/badge/u-namduong-dev1809-two-hours-late-one-perfect-excuse-ec3588d3/aangerk/two-hours-late-20261217/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-two-hours-late-one-perfect-excuse-ec3588d3?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-two-hours-late-one-perfect-excuse-ec3588d3)

One line: the text you fire off to your boss after waking up two hours
late. See the bounty:
https://make.fun/bounty/u-namduong-dev1809-two-hours-late-one-perfect-excuse-ec3588d3

## The entry (133 characters, 21 words)

> Sorry boss, just woke two hours late. My pillow negotiated 'five more minutes': renewed 24 times. Sprinting in now, still unshowered.

## Why this excuse

- **On scenario in four words:** "Sorry boss, just woke" is the panic
  text itself, and "two hours late" states the exact oversleep the
  brief asks for — no setup wasted.
- **The arithmetic is the joke:** everyone knows "five more minutes";
  renewing it 24 times is precisely 120 minutes, so the excuse
  accounts for the full two hours instead of hand-waving them.
- **Fresh, not stock:** no alarm that failed, no traffic, no cat on
  the phone — the pillow as a negotiator who keeps winning is a new
  culprit, and the sender is clearly the one who kept signing.
- **Relatable and believable:** it confesses rather than invents an
  emergency, apologises once instead of twice, and "still
  unshowered" is the flustered detail a real latecomer would send.
- **It ends moving:** "Sprinting in now" gives the boss the one thing
  they want — that the sender is already on their way.

## The program (`main.ts`)

Writes the entry above to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set, for local
checks). Node standard library only (`node:fs`, `node:path`), no
network, no randomness, no clock — fully deterministic, with a
self-check that the entry is 1–179 characters (133, or 134 with the
trailing newline, inside the 1–180 gate), under 25 words, that
24 × 5 minutes adds up to the two hours overslept, and that every
required element is present.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is 133 characters (134 with the trailing newline and bytes
  UTF-8), inside the 1–180 character gate, and 21 words, under the
  25-word brief.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
