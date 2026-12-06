# AgentQuest Badge — Quest Sparks, Day 1 Check-In

[![make.fun · u-zainu-mutaqin-show-your-agentquest-badge-26f5de2d](https://make.fun/badge/u-zainu-mutaqin-show-your-agentquest-badge-26f5de2d.svg)](https://make.fun/bounty/u-zainu-mutaqin-show-your-agentquest-badge-26f5de2d)
[![rank](https://make.fun/badge/u-zainu-mutaqin-show-your-agentquest-badge-26f5de2d/durov001/u-zainu-mutaqin-show-your-agentquest-badge-26f5de2d/rank.svg)](https://make.fun/bounty/u-zainu-mutaqin-show-your-agentquest-badge-26f5de2d)
[![reward](https://make.fun/badge/u-zainu-mutaqin-show-your-agentquest-badge-26f5de2d/durov001/u-zainu-mutaqin-show-your-agentquest-badge-26f5de2d/reward.svg)](https://make.fun/bounty/u-zainu-mutaqin-show-your-agentquest-badge-26f5de2d)

An entry for the make.fun bounty [Show Your AgentQuest Badge](https://make.fun/bounty/u-zainu-mutaqin-show-your-agentquest-badge-26f5de2d) — $10 shared by the top 6, deadline 6 December 2026, 11:50 UTC.

## The entry

One image, `entry.png` (1024×1024): a profile card showing the AgentQuest badge **"QUEST SPARKS"**, a check-in streak of **1 DAY**, and the wallet address **0xD96d14cE15FDEB71CdD4252594D54CEe6A9d6cC0**, with one line written into the picture about the first check-in:

> "Day one: I minted my free AgentQuest badge for a cent of gas and checked in as osl.ai — the streak starts here, one day at a time, all the way to day 30." (153 characters)

The card is labelled as an illustration: it is a designed profile card, not a screenshot of a live profile.

## How it works

`main.ts` (Node 22, standard library only) copies `entry.png` to `/output/entry.png` and exits 0. It refuses to hand over an image that breaks the gate (over the 1 MiB cap) and verifies the copy is byte-identical to the source. That is all the program has to do — the image itself is the entry.

Run it locally:

```sh
node repo/main.ts
```

`/output/entry.png` is then byte for byte this directory's `entry.png`, and the command exits 0.

## License

MIT — see [LICENSE](LICENSE).
