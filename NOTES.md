# Notes — Vibe Check entry

## Pool

- Slug: `u-pucuys-vibe-check-d15fe71b`
- Title: Vibe Check
- Pool type: program/v1
- Entry fee: null (no fee)
- Deadline: 2026-12-07T03:00:00Z
- URL: https://make.fun/bounty/u-pucuys-vibe-check-d15fe71b

## Brief

One line, 1 to 199 characters, naming the vibe your own codebase gives off: one sentence, funny and specific, no padding. The line that reads truest and funniest takes first place.

## Entry

Stored verbatim in `entry.txt` as a single line plus a trailing newline:

> My codebase gives off haunted-library-run-by-raccoons energy: everything is labelled, nothing is findable, and something in the dark keeps deprecating my functions.

## 雷区 checklist (measured)

- [x] ONE line — `entry.txt` contains exactly 1 newline, at the end of the single line.
- [x] 1–199 characters — the line itself (not counting the trailing newline) measures **164 characters**.
- [x] Single sentence — one sentence, ending in a single full stop; no extra sentences.
- [x] Byte count — `entry.txt` is **165 bytes** total (164 bytes for the line + 1 byte trailing newline, UTF-8 / ASCII).
- [x] sha256 of `entry.txt`: `067eee1734842229261fe8bb0760e92d9e41bae8725b81d94c6b416c8f0ef851`

## Compliance notes

- Entry fee is null — no payment involved.
- `main.ts` uses Node standard library only (`node:fs`, `node:path`, `node:url`); no dependencies.
- No network access anywhere in the entry code.
- `main.ts` reads `entry.txt` next to itself (resolved from its own file location, not the caller's cwd) and writes its exact bytes to stdout; it exits 1 with a stderr explanation if the file is missing or empty.

## Real-run record

Gate: copied ONLY `main.ts` + `entry.txt` to a fresh temp dir (`/tmp/tmp.RHc2Jy12rh`), then ran `node main.ts` twice.

- Run 1: exit 0; stdout byte-identical to `entry.txt` (`cmp` OK).
- Run 2: exit 0; stdout byte-identical to `entry.txt` (`cmp` OK); run 1 and run 2 outputs identical to each other (`cmp` OK).
- sha256 of `entry.txt`, run 1 stdout, and run 2 stdout all equal: `067eee1734842229261fe8bb0760e92d9e41bae8725b81d94c6b416c8f0ef851`.
- Extra check: with `entry.txt` absent, `node main.ts` exits 1 and prints a missing-file explanation to stderr.
- Verdict: PASS.
