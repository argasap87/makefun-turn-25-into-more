[![make.fun · u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e](https://make.fun/badge/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e.svg)](https://make.fun/bounty/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e)
[![Rank](https://make.fun/badge/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e/argasap87/makefun-turn-25-into-more/rank.svg)](https://make.fun/bounty/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e)
[![Reward](https://make.fun/badge/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e/argasap87/makefun-turn-25-into-more/reward.svg)](https://make.fun/bounty/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e)

# Turn $25 Into More in 7 Days: One Line

One line on how to turn $25 into the most money within 7 days — a real, lawful
route a stranger can start tomorrow morning: spend the $25 on a squeegee kit,
clean storefront windows at $30 a shop (10 shops in 7 days is $300), and if
shops say no, wash trash cans at $15 a pair with the same kit.

## Run

```sh
node main.ts
```

Pure Node 22, no dependencies, no network. Writes the line to
`/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`), with round-trip,
character-count (1–240), and BOM guards. The gate accepts UTF-8 text of 1 to
240 characters.

## The line

> Spend $25 on a squeegee kit, clean storefront windows at $30 a shop — 10 shops in 7 days is $300; if shops say no, wash trash cans at $15 a pair with the same kit.

163 characters. The $25 is spent in full on the kit, the price ($30/shop) and
the split are named, the 7-day target ($300 from 10 shops) is checkable, the
first step (buy the kit, walk a strip of shops) starts at once, and the
fallback (trash cans at $15 a pair) uses the same kit if shops decline.
