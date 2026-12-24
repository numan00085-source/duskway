# Duskway
Free 3D browser games portal. Static site, no build step on Vercel.

## Add a game
1. Put the game files in `embed/<slug>/` (entry: `index.html`).
2. Add an entry in `games.json` (fields are listed at the top of `build.py`; `category` is one of: simulator, car, bike, flying, sports, action, puzzle, strategy, adventure, casual) and a 640x360 thumb + 1600x900 hero in `assets/`.
3. Ads come by themselves: an ad before the game, breaks, and an ad after every few rounds. A live match with friends must never stop: set `"ad_when": "round"` and let the game answer `{dw:'ask'}` itself (see RUINWATCH).
4. Reward video, required for every new game: pick a prize that fits that game (one more life, undo, hint, extra time, a second try), one per run, never in a match against other people. When a run ends call `DWReward.offer({at: playAgainButton, label: 'Get 1 more life', note: 'Watch a short video ad to continue this run. One time per game.', give: function(){ ... }})`, load `/assets/dwreward.js` in the page, and write the prize as `"reward"` in `games.json`. If a prize makes no sense: `"reward": "none: why"`.
5. Run `python3 build.py`, then commit and push. Vercel redeploys automatically.

## Turn on ads (Adsterra or similar)
Edit `assets/ads-config.js`: set `enabled:true` and paste each slot's key and script URL from your ad dashboard.
Put your network's lines in `ads.txt`. Prefer banner formats only; avoid pop-unders on a student audience.

## Before launch
Set `SITE_URL` (env var or in `build.py`) and the contact email in `build.py`, then rebuild.
Have the Privacy/Terms pages reviewed by a lawyer.

