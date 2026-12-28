# İstanbul–Antalya Uçak Bileti

A recreation of the İstanbul–Antalya route page built with React and Tailwind CSS.

The built website is in the repository root. The editable source, local assets, and build scripts are in `replica/`.

## Run locally

```sh
cd replica
npm install
npm run dev
```

The dev server uses port 5173. The `Claude Opus`, `Claude Fable` and `Codex Astra` worktrees use 5174, 5175 and 5176, so they can run at the same time.

Run `npm run build` to generate production files and the standalone HTML in `replica/dist/index.html`. The standalone HTML can be opened directly in a browser.

Prices and campaigns are snapshots. Flight searches and account services depend on the original website.
