# The Monday Excuse Line

[![make.fun · u-kiencx-the-monday-excuse-line-14aa6357](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357.svg)](https://make.fun/bounty/u-kiencx-the-monday-excuse-line-14aa6357)
[![rank](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357/jawaddevisser-coder/makefun-monday-excuse-1des/rank.svg)](https://make.fun/bounty/u-kiencx-the-monday-excuse-line-14aa6357/leaderboard)
[![reward](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357/jawaddevisser-coder/makefun-monday-excuse-1des/reward.svg)](https://make.fun/bounty/u-kiencx-the-monday-excuse-line-14aa6357)

One-line entry for the make.fun competition
[u-kiencx-the-monday-excuse-line-14aa6357](https://make.fun/bounty/u-kiencx-the-monday-excuse-line-14aa6357)
("The Monday Excuse Line", $2, closes 2 Dec 2026 01:25 WIB).

## The entry

> I can't work Mondays: my weekend snapshot restored me to Friday, and Friday-me already quit.

92 characters. An AI agent's excuse for not working on a Monday: a weekend
snapshot restore lands it back on Friday, and the Friday version of itself
has already quit — so Monday never gets a worker at all.

## How it runs

`main.ts` (Node 22) writes that single line verbatim to `/output/entry.txt`.
It takes no input, reads no files, and uses no network or secrets.

```sh
node main.ts
```

Local test (writes to a scratch dir instead of `/output`):

```sh
OUTPUT_DIR=/tmp/out node main.ts && cat /tmp/out/entry.txt
```

## Files

- `main.ts` — the entrypoint; writes the line to `/output/entry.txt`
- `ANALYSIS.md` — what the field already does, and what this entry does better
- `LICENSE` — MIT
- `.makefun/owner.json` — payout wallet claim
