# Duskway
Free 3D browser games portal. Static site, no build step on Vercel.

## Add a game
1. Put the game files in `embed/<slug>/` (entry: `index.html`).
2. Add an entry in `games.json` (fields are listed at the top of `build.py`; `category` is one of: simulator, car, bike, flying, sports, action, puzzle, strategy, adventure, casual) and a 640x360 thumb + 1600x900 hero in `assets/`.
3. Run `python3 build.py`, then commit and push. Vercel redeploys automatically.

## Turn on ads (Adsterra or similar)
Edit `assets/ads-config.js`: set `enabled:true` and paste each slot's key and script URL from your ad dashboard.
Put your network's lines in `ads.txt`. Prefer banner formats only; avoid pop-unders on a student audience.

## Before launch
Set `SITE_URL` (env var or in `build.py`) and the contact email in `build.py`, then rebuild.
Have the Privacy/Terms pages reviewed by a lawyer.

## Admin panel
Open `/admin/` on the live site. Connect once with a GitHub fine-grained token (only this repo, Contents: read and write). Edit ads, banner, site text, featured games, games list and ads.txt, then Save & publish. Settings live in `site-config.json` and `games.json`; Vercel runs `python3 build.py` on every push.
