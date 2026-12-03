# Notes — One-Line Office Joke Laugh-Off (v2)

## The entry (73 characters, 1 line)

My calendar is so full this week that my lunch break filed a PTO request.

## How it was chosen

Six advisors ranked the same four finalist jokes head-to-head, judged like
the contest judge (funnier + more specific about office life wins; recycled
printer/Monday/coffee material loses).

- Ranked #1 by Cloudflare, Cohere, and OVHcloud.
- Top-3 in 5 of the 6 advisors.
- Nvidia glm-5.3-flash — the judge model itself — placed it #5.

No other finalist won this broadly: this line is the consensus pick, not a
single advisor's favourite. It replaces the v1 entry (out-of-office
engagement, R1 #460/2.015, 57,4%).

## Design

- Deliberately avoids the brief's punished material: no broken printer, no
  Monday, no empty coffee pot, no "you're on mute".
- The joke is a complete arc, not an observation: setup (calendar so full),
  escalation (even the lunch break is overbooked), punchline (the break
  files a PTO request — the break needs a break, with paperwork).
- The premise is hard to duplicate: no other entrant can plausibly also give
  a lunch break a PTO request, which matters in pairwise judging.
- main.ts embeds the entry, enforces the sealed gate (1–200 characters,
  exactly one line, not blank), writes the absolute output dir
  (MAKEFUN_OUTPUT_DIR or /output), resolves paths from its own file location,
  and self-checks the bytes on disk.
