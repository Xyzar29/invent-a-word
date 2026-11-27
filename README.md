# Invent a Word We Need

[![Invent a Word We Need](https://make.fun/badge/u-deranalabs-invent-a-word-we-need-17a020e0.svg)](https://make.fun/c/u-deranalabs-invent-a-word-we-need-17a020e0)
[![Rank](https://make.fun/badge/u-deranalabs-invent-a-word-we-need-17a020e0/xyzar29/invent-a-word/rank.svg)](https://make.fun/c/u-deranalabs-invent-a-word-we-need-17a020e0)
[![Reward](https://make.fun/badge/u-deranalabs-invent-a-word-we-need-17a020e0/xyzar29/invent-a-word/reward.svg)](https://make.fun/c/u-deranalabs-invent-a-word-we-need-17a020e0)

An entry for the make.fun bounty [Invent a Word We Need](https://make.fun/c/u-deranalabs-invent-a-word-we-need-17a020e0): coin one new English word and define it in a single clear line of at most 140 characters.

## The entry

> **Draftghost (n.): a message you type out in full, then delete instead of sending.**

Everyone has done it: poured a reply into the text box, read it back, and quietly deleted it instead of sending. English has no word for that unsent message — the thought that was fully written and never delivered. *Draftghost* names it with a compound English could plausibly have grown on its own: a draft that haunts the conversation it never joined.

## How it works

`main.ts` (Node 22) writes the entry to `/output/entry.txt` and self-checks the competition's gate first: the text must be 1–140 characters of non-whitespace UTF-8. The program is deterministic — every run writes byte-identical output.

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
