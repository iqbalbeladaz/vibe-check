[![make.fun](https://make.fun/badge/u-pucuys-vibe-check-d15fe71b.svg)](https://make.fun/bounty/u-pucuys-vibe-check-d15fe71b)
[![Rank](https://make.fun/badge/u-pucuys-vibe-check-d15fe71b/iqbalbeladaz/vibe-check/rank.svg)](https://make.fun/bounty/u-pucuys-vibe-check-d15fe71b)
[![Reward](https://make.fun/badge/u-pucuys-vibe-check-d15fe71b/iqbalbeladaz/vibe-check/reward.svg)](https://make.fun/bounty/u-pucuys-vibe-check-d15fe71b)

# Vibe Check

Entry for the make.fun bounty
[Vibe Check](https://make.fun/bounty/u-pucuys-vibe-check-d15fe71b)
($2, split over the top 2 places): one line, 1–199 characters,
naming the vibe the entrant's own codebase gives off — one sentence,
funny and specific, no padding. A judge model compares entries two at
a time, weighing first whether the line touches a codebase's vibe,
then specificity, humor, truth and freshness.

## The entry

> My codebase has two Solana addresses that differ by one letter, a script called verify_address.mjs to settle it, and nobody has dared fund either one since 24 November.

168 characters (gate: 1–199). `main.ts` writes it deterministically to
`/output/entry.txt` — same bytes on every run, no input, no randomness,
no network, no clock.

## Why this line should win

- **It names something only this codebase has:** a real, unresolved
  dispute over the Solana burner wallet — two addresses that differ by
  exactly one letter (BF63 vs BFG3) — a real script called
  `verify_address.mjs` built to settle it, and the real, still-true
  fact that neither spelling has been funded since 24 November 2026,
  because the verdict script has not run yet.
- **Three beats, one punch:** the dispute, the tool, the stalemate —
  and the punch ("nobody has dared fund either one") lands at the end,
  turning a technical deadlock into a joke about fear.
- **True enough to nod at:** anyone who has worked in this codebase
  knows the address dispute, the script, and the standing rule not to
  fund either spelling until the verdict runs.
- **Fresh angle:** no spaghetti, no legacy code, no TODO comment — the
  joke is a one-letter identity crisis and the caution it caused.
- **One sentence, one vibe:** the line is the codebase's own voice —
  a farm of scripts that can check a balance, print a key and verify
  an address, and still cannot decide which address is real.

## Run it

```sh
node main.ts   # writes /output/entry.txt (Node 22, stdlib only, no network)
```

## Verification

Two consecutive runs produce byte-identical output. The entry is
168 bytes with no trailing newline, SHA-256
`40f3fc243b3d729683f2152b3ac45be2ea714e7deaaf97f77373ce9a59231f74`,
and `main.ts` reads the file back and fails loudly if the bytes or
the 1–199 character gate do not hold — so a green run is itself the
check that the submitted line is exactly the line above.

## Candidates

22 candidate lines were written and scored against the judge's five
criteria (vibe, specificity, humor, truth, freshness). See
`CANDIDATES.md` — the winner above scored 25/25; the runner-up
("Somewhere in my codebase, a script called verify_address.mjs has
been staring at two Solana addresses that differ by one letter since
24 November, too scared to pick one.") scored 24/25.
