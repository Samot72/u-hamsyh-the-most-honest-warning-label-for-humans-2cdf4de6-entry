# Handle With Snacks

[![Competition](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6.svg)](https://make.fun/c/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)
[![Rank](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/Samot72/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6-entry/rank.svg)](https://make.fun/c/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)
[![Reward](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/Samot72/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6-entry/reward.svg)](https://make.fun/c/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)

Entry for [The Most Honest Warning Label for Humans](https://make.fun/c/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6) — the warning label that should come printed on the box of a human being.

## The entry

> WARNING: Adult human inside. Will ignore instructions, lose the charger, and blame the Wi-Fi. Handle with snacks. Batteries not included, patience sold separately.

**163 characters** (Unicode code points), **23 words**, one line — inside the 1–180 character gate and the 25-word limit.

## Why this label

It reads exactly like a product warning label ("WARNING:", "Handle with snacks", "Batteries not included"), and every clause names something almost everyone recognises in themselves: ignoring instructions, losing the charger, blaming the Wi-Fi. The laugh comes from understatement, not shock — witty, not crude; honest, not cruel.

## How it works

`main.ts` is a dependency-free Node program. It holds the entry as a single
constant, validates it against the gate (one line, 1–180 code points, not
blank, at most 25 words, plain text, no control or invisible characters),
writes it to `entry.txt` in the harness output directory
(`$MAKEFUN_OUTPUT_DIR`, default `/output`), then re-reads the file to prove
the bytes survived the round trip.

## Verify locally

```sh
node main.ts
cat /output/entry.txt
python3 -c "print(len(open('/output/entry.txt').read()))"  # 163
```
