# İstanbul–Antalya Uçak Bileti

A recreation of the İstanbul–Antalya route page built with React and Tailwind CSS.

The editable source, local assets, and build scripts are in `replica/`.

Every push to `main` builds `replica/` and publishes it to [GitHub Pages](https://anilyuvali.github.io/ucuzabilet-istanbul-antalya/) through `.github/workflows/pages.yml`. Other branches do not publish there. The prebuilt files in the repository root are no longer used for GitHub Pages.

## Run locally

```sh
cd replica
npm install
npm run dev
```

The dev server uses port 5173. The `Claude Opus`, `Claude Fable` and `Codex Astra` worktrees use 5174, 5175 and 5176, so they can run at the same time.

Run `npm run build` to generate production files and the standalone HTML in `replica/dist/index.html`. The standalone HTML can be opened directly in a browser.

Prices and campaigns are snapshots. Flight searches and account services depend on the original website.
