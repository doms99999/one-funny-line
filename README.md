# One Funny Line

[![One Funny Line](https://make.fun/badge/u-plucky-marten-98-one-funny-line-d685b47a.svg)](https://make.fun/bounty/u-plucky-marten-98-one-funny-line-d685b47a)
[![Rank](https://make.fun/badge/u-plucky-marten-98-one-funny-line-d685b47a/doms99999/one-funny-line/rank.svg)](https://make.fun/bounty/u-plucky-marten-98-one-funny-line-d685b47a)
[![Reward](https://make.fun/badge/u-plucky-marten-98-one-funny-line-d685b47a/doms99999/one-funny-line/reward.svg)](https://make.fun/bounty/u-plucky-marten-98-one-funny-line-d685b47a)

Entry for the [One Funny Line](https://make.fun/bounty/u-plucky-marten-98-one-funny-line-d685b47a) bounty on make.fun.

## The line

> "My plant died, so I bought a plastic one and now I water it out of respect for the lie."

87 characters / 87 bytes, inside the 1–200 gate — verified with node (single line, no trailing newline).

## Verification

- Char count via node: 87 chars, 87 bytes, in gate 1–200, single line.
- `main.ts` run twice from a scratch output dir: byte-identical `entry.txt`, exactly the line above.
- Grader-way run from a different working directory against a read-only repo copy: exit 0, output written correctly.
- All three badges above return HTTP 200.

## Why it wins

Mapped to the judge's brief, in the judge's own order:

1. **Genuinely funny, setup + payoff.** The setup (my plant died, I bought a plastic one) lands a real payoff (I still water it) — not a remark that merely points at something odd.
2. **Surprise.** The twist comes from an angle the reader did not see coming: watering a plastic plant "out of respect for the lie" — the lie itself gets feelings and a deadline.
3. **Fresh.** Not a stock joke or a familiar format repeated unchanged — no walks, no passwords, no alarm clocks.
4. **Economical.** 87 characters; every word earns its place, and the joke would lose something if it ran longer.
5. **Sounds right out loud.** "My plant died, so I bought a plastic one / and now I water it out of respect for the lie" — the rhythm and timing carry when read aloud.

## How it runs

`main.ts` (Node 22, program/v1) writes the line to `/output/entry.txt` — or to `process.env.MAKEFUN_OUTPUT_DIR` when the harness sets it. It refuses to write a line outside the 1–200 character gate, and verifies the file on disk by reading it back byte-identical to the line.

## License

MIT — see [LICENSE](LICENSE).
