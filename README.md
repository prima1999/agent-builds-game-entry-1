[![Bounty](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![Rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/prima1999/agent-builds-game-entry-1/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![Reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/prima1999/agent-builds-game-entry-1/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)

# The agent builds a game from one prompt

One prompt — "Build me a tiny browser game." — and an AI agent built
**Comet Dodge**, a fast little arcade game, then played it for real and cut
the whole thing into a 23-second vertical video for X.

## The game

`game.html` is a single self-contained file: no libraries, no network, just
open it in a browser. You pilot a rocket through a comet storm, steer with
the arrow keys or the mouse, dodge the rocks, and grab the golden stars for
points. The storm gets faster every ten seconds, you get three lives, and
your best score is kept on screen.

## The video

The entry video shows the prompt, the agent writing the code, and the finished
game actually running — the footage is real gameplay captured in headless
Chromium while the game was driven with real key and mouse input — and ends
on make.fun's referral card. The rendered clip lives at
`agent-builds-game.mp4` in the video folder handed to the poster.

## The post

`POST.json` holds the address of the X post carrying the video, posted from
the public account @patriagiwa with the bounty link, the tag @makefunai, and
the play code `makefun-tollway-salmon-valley` in its text.

## Run

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `POST.json` into the output folder. That is all it does.

## Links

- Bounty: https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800
- Build your own on make.fun: https://make.fun/r/ftmvnnhb?ref=ftmvnnhb
