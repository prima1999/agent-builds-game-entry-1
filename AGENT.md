# Agent task — The agent builds a game from one prompt

## Bounty

make.fun bounty `post-x-the-agent-builds-a-game-from-20261201-0800`: an AI
agent builds a tiny browser game from one prompt, films the prompt, the
build, and the finished game running, and the video goes out as a native
video post on X. $100 in USDC is split across the top 50 posts by score
(views + 10 × likes, reposts, quotes and replies). Closes 2 Dec 2026 15:00
WIB; results 16 Dec 2026.

## What this entry is

- **The prompt:** "Build me a tiny browser game."
- **The game:** Comet Dodge (`game.html`) — one self-contained HTML file.
  Steer a rocket with the arrow keys or mouse, dodge falling comets, collect
  stars, three lives, speed rises every ten seconds.
- **The video:** 23 seconds, vertical 1080×1920, H.264 + AAC. Hook with the
  prompt, code appearing as the agent works, twelve seconds of real gameplay
  captured in headless Chromium with real key and mouse input, then make.fun's
  press-pack referral card with the code `ftmvnnhb` typed into its field.
- **The post:** from the public account @patriagiwa, text carries the bounty
  link, @makefunai, and the play code `makefun-tollway-salmon-valley`.

## Files

- `game.html` — the game, playable offline in any browser.
- `main.ts` — copies `POST.json` to the output directory (Node 22+).
- `POST.json` — the X post address (placeholder until the video is posted).
- `README.md` — badges, description, run instructions, referral link.
- `LICENSE` — MIT.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

Then check `out/POST.json` exists.

## Notes for the finisher

Do not bundle, check, or submit until Prima has posted the video on X and
the real post URL is in `POST.json`. Keep the post and the account public
until results are out (16 Dec 2026).
