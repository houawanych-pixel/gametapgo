# GameTapGo

Scroll, tap, play game demos in your browser. Live at https://gametapgo.com

- `index.html` holds the whole site (feed, My Games, Kids Mode / 17+ unlock).
- Add a game: add an entry to `GAMES` in `index.html` and a 540x960 cover in `img/`.
- Pushing to `main` deploys it with GitHub Pages (`.github/workflows/pages.yml`).

The 17+ unlock is a birth-year check stored on the device. It's a placeholder until real accounts exist.

## Games hosted here
Hova Matrix is at GitHub's 1 GB limit for a site, so new games go in `games/<id>/` here and Hova Matrix links to them.
- `games/rage-impact/`: web export of https://github.com/houawanych-pixel/rage-impact. Don't edit it here, run `tools/web/site.sh <this repo>` in that project.
- `games/future-warfront/`: web export of https://github.com/houawanych-pixel/future-warfront. Don't edit it here, run `web/publish.sh <this repo>` in that project.
- `games/global-mecha-strike/`, `games/cross-collision/`, `games/chanobi/`, `games/ai-race/`: moved here from hova-matrix on December 28, 2026. Update them here. Old hova-matrix links send people on.
- `aurora/`: copy of `aurora/` in hova-matrix (v1.6), for games hosted here. In the GameTapGo player she is only the guide.
