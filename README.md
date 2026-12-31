# GameTapGo

Scroll, tap, play game demos in your browser. Live at https://gametapgo.com

- `index.html` holds the whole site (feed, My Games, Kids Mode / 17+ unlock).
- Add a game: add an entry to `GAMES` in `index.html` and a 540x960 cover in `img/`.
- Pushing to `main` deploys it with GitHub Pages (`.github/workflows/pages.yml`).

The 17+ unlock is a birth-year check stored on the device. It's a placeholder until real accounts exist.

## Where the games live
GameTapGo is the front door. The games live on the Hova Matrix sites on GitHub Pages, about 1 GB each, and open in the player here. Aurora's brain works there without any setup.
- hova-matrix-2: Homelancer Tabletop.
- hova-matrix-3: Rage Impact, Global Mecha Strike, Cross Collision, Chanobi, AI Race. Moved from here on December 30, 2026; the old addresses send people on.
- hova-matrix-4: empty, for new games.
- `games/future-warfront/` is still here: web export of https://github.com/houawanych-pixel/future-warfront. Don't edit it here, run `web/publish.sh <this repo>` in that project.
- `aurora/`: the shared helper (v1.9), used by Future Warfront here. In the GameTapGo player she is only the guide.
