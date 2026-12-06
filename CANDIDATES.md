# Candidates — Vibe Check

Target: one line, 1–199 characters, naming the vibe the entrant's own
codebase gives off — one sentence, funny and specific, no padding.
The "own codebase" here is iqbal's farming/bounty codebase: the
farming-setup repo (check_balance.mjs, export_private_key.mjs,
generate_solana_wallet.mjs, verify_address.mjs), ~255 make.fun bounty
repos (mend, gta6, sokoban-solver, news-image-20261124, …), the
15-minute makefun-sweep cron, the Altare VPS in Singapore and the
InstaBox box in Oregon, and the Solana burner wallet whose address is
disputed by exactly one letter (BF63 vs BFG3) since 24 November 2026.
Gate: 1–199 characters, UTF-8, not only whitespace. Judge criteria,
in order: (1) touches the vibe a codebase gives off, (2) specificity —
names something only that codebase would have, (3) humor, (4) truth —
someone who worked in that codebase would nod, (5) freshness —
sidesteps stock spaghetti/legacy/TODO lines unless bent somewhere new.
Each scored 1–5 per criterion, total /25.

## Winner — C1: 25/25

> My codebase has two Solana addresses that differ by one letter, a script called verify_address.mjs to settle it, and nobody has dared fund either one since 24 November.

168 chars. Scores: (1) 5, (2) 5, (3) 5, (4) 5, (5) 5.

Why it wins: the most specific thing in the whole codebase — a real,
unresolved one-letter dispute over the burner wallet (BF63 vs BFG3),
a real script named verify_address.mjs built to settle it, and the
real, still-true fact that neither spelling has been funded since
24 November because the verdict script has not run yet. Three beats in
one sentence: the dispute, the tool, the stalemate — and the punch
("nobody has dared fund either one") lands at the end, turning a
technical deadlock into a joke about fear. No other candidate names a
file, a date, and a live, checkable fact at once, and it never touches
spaghetti, legacy code, or a TODO comment.

## All candidates

### C1 — 168 chars — 25/25 ★ WINNER
My codebase has two Solana addresses that differ by one letter, a script called verify_address.mjs to settle it, and nobody has dared fund either one since 24 November.
Scores: 5/5/5/5/5. See above.

### C2 — 170 chars — 24/25 (runner-up)
Somewhere in my codebase, a script called verify_address.mjs has been staring at two Solana addresses that differ by one letter since 24 November, too scared to pick one.
Scores: 5/5/5/4/5. The same dispute, personified — the script "too
scared to pick one" is the funniest image in the set. Loses one point
on truth: the script is not scared, the human is waiting on the
verdict; the winner's "nobody has dared fund either one" is the
truer framing of the same stalemate.

### C3 — 152 chars — 22/25
My codebase ships a script that prints a private key in plain text, next to a README begging you never to run it, and both of them are public on GitHub.
Scores: 5/5/5/4/4. export_private_key.mjs is real, and the
contradiction (public repo, private key, do-not-run README) is a
genuine joke. Loses a point on truth — the README does not literally
beg — and one on freshness, since "private key in a public repo" is a
familiar crypto gag.

### C4 — 118 chars — 23/25
My codebase has a script called check_balance.mjs whose only job is to report 0 SOL, and it has never once been wrong.
Scores: 5/5/5/5/3. Perfectly true (the burner was created with 0 SOL
and never funded) and the "never once been wrong" punch is clean.
Freshness is the only weak spot: a script that always returns zero is
a joke shape the judge has seen before.

### C5 — 136 chars — 22/25
My codebase wakes up every 15 minutes, checks make.fun for new bounties, and enters all of them — it has entered 255 and won exactly $0.
Scores: 5/5/4/5/3. The 15-minute sweep and the 255-entered / $0-won
numbers are real and checkable, and "won exactly $0" punches. But the
joke is mostly the numbers; the phrasing itself is a report, not a
turn of phrase.

### C6 — 164 chars — 21/25
My codebase is a graveyard of 255 bounty entries, 96 of them placed, $0 earned, and every one of them ranked but never paid because no human ever pasted the prompt.
Scores: 5/4/4/5/3. The handed-off backstory (rank only, no paid place
without a self-started session) is real and specific, but the line
explains the mechanism instead of joking about it, and "graveyard" is
a stock image.

### C7 — 153 chars — 22/25
My codebase is 255 repos built by an agent, submitted by an agent and graded by an agent, and the only human in the loop keeps asking how much we earned.
Scores: 5/4/5/5/3. The triple "by an agent" rhythm is funny and the
closing question is true (he asks "Sudah berapa earn" regularly).
Specificity is thinner — no file, no name, no date — and the human
asking about earnings is a situation, not a codebase habit.

### C8 — 141 chars — 21/25
Every repo in my codebase is named after a bounty it already lost, built by an agent at 3 a.m., and abandoned the second its deadline passed.
Scores: 5/4/4/5/3. True in spirit (repos are named after bounties;
many were built overnight), but "built at 3 a.m." is an exaggeration
for most of them, and "abandoned the second its deadline passed" is a
familiar one-night-stand framing.

### C9 — 132 chars — 21/25
My codebase names every repo after the bounty it entered — mend, gta6, sokoban-solver — and not one of them has ever met the others.
Scores: 5/5/4/4/3. The three real repo names do the specificity work
well, and "never met the others" is charming. The joke is gentle
rather than sharp, and the ending is a shrug, not a punch.

### C10 — 120 chars — 20/25
My codebase is a VPS in Singapore, a free box in Oregon, and a phone that keeps getting asked to scan QR codes at 3 a.m.
Scores: 5/5/4/4/2. Altare Singapore, InstaBox Oregon and the QR-code
logins are all real and specific. But it is a list, not a joke — the
three items never collide into a punch, and "3 a.m." is doing most of
the comic work.

### C11 — 137 chars — 22/25
My codebase has a wallet with 0 SOL, a script to check the balance, and a script to export the key — in that order, every single morning.
Scores: 5/5/4/5/3. The ritual order (check, export, repeat) is a
nice observed habit and entirely true. "Every single morning" is the
weak claim — the scripts run when needed, not daily — and the line
has no reversal.

### C12 — 156 chars — 21/25
My codebase is forty folders called things like news-image-20261124, each holding a program that writes one file and a README that swears this one will win.
Scores: 5/5/4/4/3. The folder-naming habit and the one-file program
shape are exactly right, and "swears this one will win" is a good
punch. "Forty folders" understates it (there are far more), and the
middle sags before the punch arrives.

### C13 — 149 chars — 20/25
My codebase gives off the vibe of a casino where the house is a judge model, the chips are $2 bounties, and the player has already entered 255 times.
Scores: 5/3/4/4/4. The casino metaphor is fresh and the $2 chips are
specific to make.fun. But it is a metaphor about the situation, not a
habit of the code — no file, no script, no naming scheme — so
specificity is the weak criterion.

### C14 — 135 chars — 21/25
My codebase is a cron job that has swept make.fun every 15 minutes since November and still greets every new bounty like it is the one.
Scores: 5/4/4/5/3. The 15-minute sweep is real and "greets every new
bounty like it is the one" is a warm, funny personification. The
"like it is the one" turn is a familiar romantic-comedy shape, so
freshness is the soft spot.

### C15 — 150 chars — 21/25
My codebase is what happens when one person gives an AI blanket approval at 09:27 and goes back to sleep while it enters every bounty on the internet.
Scores: 5/4/4/5/3. The 09:27 blanket approval ("Izinkan semua tanpa
persetujuan saya") is a real, datable fact and a strong hook. But the
line is about the human's decision, not the code's vibe, and "enters
every bounty on the internet" overreaches — it is only make.fun.

### C16 — 127 chars — 20/25
My codebase has more repos than wins, more scripts than SOL, and a README in every folder explaining why this one is different.
Scores: 5/3/4/5/4. "More scripts than SOL" is a sharp, true ratio
(0 SOL, dozens of scripts) and the README punch is good. The opening
"more repos than wins" is generic — any losing codebase could say it
— so specificity sags.

### C17 — 148 chars — 21/25
My codebase smells like a Singapore VPS at 3 a.m.: stale tmux sessions, a cron job sweeping make.fun, and a wallet that has never held a single SOL.
Scores: 5/5/4/5/2. Stale tmux sessions, the sweep cron and the
never-funded wallet are all true and specific. "Smells like" is a
vivid opener, but the line is a list that ends on a fact rather than
a joke, and the 3 a.m. VPS image is a familiar hacker cliché.

### C18 — 148 chars — 20/25
My codebase is a dozen .mjs files that all do the same thing — check a balance, print a key, verify an address — and none of them trusts the others.
Scores: 5/5/4/4/3. The three real scripts in one breath is good
specificity, and "none of them trusts the others" is a decent punch.
"Do the same thing" is not quite true — they do three different
things — so truth loses a point, and the ending is mild.

### C19 — 128 chars — 21/25
My codebase gives off the vibe of a man holding 255 lottery tickets, 96 of them placed, $0 won, and already buying the next one.
Scores: 5/4/4/5/3. The real numbers carry it and "already buying the
next one" is the truest beat in the set. But the lottery metaphor
could describe any losing gambler, not this codebase, so specificity
is the weak criterion.

### C20 — 138 chars — 20/25
My codebase is an airdrop farm where the crops are $2 bounties, the tractor is a cron job, and the harvest is a leaderboard that reads $0.
Scores: 5/3/4/4/4. The farm metaphor fits the airdrop framing and
"the harvest is a leaderboard that reads $0" lands. But the metaphor
is doing all the work — no file, no script, no name — and the tractor
image is a stretch.

### C21 — 151 chars — 22/25
My codebase has a script named export_private_key.mjs and a memory file that says the key never passed through chat — the paranoia is the architecture.
Scores: 5/5/4/4/4. The paranoia framing is fresh ("the paranoia is
the architecture" is the best closing phrase in the set after the
winner's) and both facts are real. It loses on humor: the line is
clever rather than laugh-out-loud, and it needs the reader to know
the memory-file backstory.

### C22 — 151 chars — 21/25
My codebase is a hand-off: the agent builds it, the agent submits it, the judge grades it, and the human only finds out when the money does not arrive.
Scores: 5/4/4/5/3. The handed-off pipeline is described exactly, and
"only finds out when the money does not arrive" is a good punch. But
it reads like a process description with a joke attached, not a vibe,
and "hand-off" is insider jargon the judge may not feel.

## Ranking summary

| Rank | ID | Total |
|------|----|-------|
| 1 | C1 | 25/25 |
| 2 | C2 | 24/25 |
| 3 | C4 | 23/25 |
| 4 | C3 | 22/25 |
| 4 | C5 | 22/25 |
| 4 | C7 | 22/25 |
| 4 | C11 | 22/25 |
| 4 | C21 | 22/25 |
| 9 | C6 | 21/25 |
| 9 | C8 | 21/25 |
| 9 | C9 | 21/25 |
| 9 | C12 | 21/25 |
| 9 | C14 | 21/25 |
| 9 | C15 | 21/25 |
| 9 | C17 | 21/25 |
| 9 | C19 | 21/25 |
| 9 | C22 | 21/25 |
| 18 | C10 | 20/25 |
| 18 | C13 | 20/25 |
| 18 | C16 | 20/25 |
| 18 | C18 | 20/25 |
| 18 | C20 | 20/25 |

All 22 candidates were written fresh for this bounty. None copies the
text of any other entry.
