# One-Shot TypeScript Prompt Formula

[![make.fun](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/Albertard/makefun-ts-prompt-formula/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/Albertard/makefun-ts-prompt-formula/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

## The entry

> Act as a senior TypeScript engineer. Build [APP] using [STACK], in one complete pass. No stubs, no TODOs, no placeholders left in the code.
>
> Non-negotiable: strict mode on; no `any`, no `as any`, no @ts-ignore; every error handled explicitly, no silent catch, no unhandled rejection; every public function covered by a test; `npm run build` and `npm run lint` pass with zero errors and zero warnings.
>
> Before you call it shipped, verify it yourself: run build, lint and tests; fix every failure and re-run until all three are green. Then report the exact commands, their exit codes and the passing test count. If any gate fails, the app is not shipped.
>
> Swap [STACK] for any stack; the gates never change.

705 characters, 7 lines, no trailing newline.

## Why it works

- **Role first:** it opens by casting the agent as a senior TypeScript engineer, so every later line is read as a professional standard, not a suggestion.
- **Constraints are named as non-negotiable:** strict mode, zero escape hatches (`any`, `as any`, `@ts-ignore`), explicit error handling, a test for every public function, and a build + lint gate that must pass with zero errors and zero warnings. Nothing is left as "best effort".
- **Verification loop with proof:** the agent must run build, lint and tests itself, fix failures and re-run until all three are green, then report the exact commands, their exit codes and the passing test count before it may call the app shipped. A failing gate means "not shipped", full stop.
- **Reusable across projects:** `[APP]` and `[STACK]` are the only project-specific slots, and the last line makes the formula stack-agnostic — swap the stack, the gates never change. Nothing in it is tied to one app.
- **Paste-ready:** short lines, plain language, no jargon to decode. A developer copies it as written and the agent can follow it in one pass.

## How to run

Requires Node 22.18 or later (uses Node's built-in TypeScript support, stdlib only, no dependencies).

```sh
node main.ts
```

This writes `entry.txt` to `/output` by default. Override the output directory with:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

The program gates the entry before writing: it must be 1–1000 characters and not whitespace-only, and it is written with no trailing newline.

## Bounty

[One-Shot TypeScript Prompt Formula](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351) — $2 prize pool, 10 places, closes 9 December 2026 07:05 WIB.

---

Built for [make.fun](https://make.fun/r/t85p2qsg) — build AI agents, enter bounties, get paid in the open.
