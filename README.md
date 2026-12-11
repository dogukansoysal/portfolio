# Doğukan Soysal | Portfolio

Single-page English game-development portfolio, built with React, TypeScript, Vinext, Tailwind and Sites/Cloudflare Workers.

## Local development

Use Node 22.13 or newer. Install with `npm ci`, then run `npm run dev`.

- `npm run build` produces the Sites Worker and client assets in `dist/`.
- `npx tsc --noEmit --incremental false` checks TypeScript.
- `npm run lint` checks the entire starter, including existing UI-library violations.
- `npx oxlint app components/project-gallery.tsx lib/projects.ts` checks the portfolio-specific code.

## Project content

### Unlisted `/mobile` page

`/mobile` is a gameplay-reel page shared directly with mobile publishers. It is not linked from the homepage and has `noindex, nofollow`. The game list is `lib/mobile-games.ts`; the cards are in `components/mobile-showcase.tsx`. Each game uses `public/mobile/<slug>.mp4` (540×810, muted H.264, fast-start) and `<slug>.jpg` (poster). These come from the web/mobile kit's 2:3 CrazyGames previews (`web-mobil-kit/indir/<slug>-vitrin/crazygames/`): 15–20 s, gameplay only, no marketing text. App Store and Google Play badges render without a link until `appStore` / `googlePlay` is set on the game. Videos load and play only while the card is on screen.

Each publisher gets its own link, `/mobile?for=<key>` (`publisherViews` in `lib/mobile-games.ts`): the view puts its picks first and hides games whose source game that publisher owns (e.g. no Mob Control take for Voodoo). Unknown keys show every game. The grid renders after mount because a static export cannot read the query on the server.

`public/pitch/<game>.pdf` holds publisher pitch decks for the PC games (FRAMEOUT, DinerDeck, Exit Protocol: Emergency, Kansei Drift Racing). They are unlisted, like `/mobile`. The source is outside this repo, in the web/mobile kit's `indir/_rapor/outreach/pitch/decks.mjs`.

`next.config.ts` uses `trailingSlash: false`: with `true`, Vinext's static export gets a 308 on any second route. Pages then serves `mobile.html` at `/mobile`.

### Homepage projects

Edit `lib/projects.ts` to update project descriptions, names and Steam links. The gallery is in `components/project-gallery.tsx`. Every project uses `public/projects/<slug>.jpg` and `<slug>.mp4`.

The 15 recordings came from the owner's `Videos/Portfolio` folder. Web copies use H.264/AAC, fast-start MP4 and up to 720p landscape / 960p portrait. Originals are untouched. The gallery initially loads only still images. Hover or keyboard focus mounts a muted looping inline preview; leaving stops playback and releases the source. Clicking opens the full player. Poster frames are extracted from the supplied gameplay, not generated artwork.

The Mobile group appears first. The PC group starts with Recharge, Floor 9, FRAMEOUT and DinerDeck, in that order. FRAMEOUT and DinerDeck carry the owner-requested Coming soon labels. The first four PC cards receive larger presentation; mobile cards preserve portrait gameplay. Descriptions are short genre sentences. Exit Protocol's puzzle/escape horror description and Heaven, Maybe Later's narrative simulation description were confirmed by the owner. Decorative entrance and hover motion respect reduced-motion preferences; previews remain explicitly triggered by hover/focus.

Deckline's source has decoding corruption starting around 21.5 seconds. Its web copy uses the verified first 20 seconds. Source videos did not include subtitle files; captions remain an accessibility limitation, and the player has one documented lint exception instead of fabricated captions.

The owner confirmed Team Lead responsibilities covering development, project management and production for the six Room Games titles linked below. DinerDeck and FRAMEOUT are credited separately as Team Lead, Designer & Producer. Credits are stored per project, independently of Steam links; no role claim is made for the remaining seven projects.

Official description sources, checked 2026-09-07:

- [Deckline](https://store.steampowered.com/app/3481320/Deckline/)
- [Recharge](https://store.steampowered.com/app/3225420/Recharge_Room_Games/)
- [Floor 9](https://store.steampowered.com/app/3106510/Floor_9/)
- [Fine Dying](https://store.steampowered.com/app/3352910/Fine_Dying/)
- [glix](https://store.steampowered.com/app/2569590/glix/)
- [Motorcycle Night Ride](https://store.steampowered.com/app/3358360/Motorcycle_Night_Ride/)

Additional Steam links and roles supplied by the owner:

- [DinerDeck](https://store.steampowered.com/app/3080550/DinerDeck/): Team Lead, Designer & Producer
- [FRAMEOUT](https://store.steampowered.com/app/5086360/FRAMEOUT/): Team Lead, Designer & Producer

Other descriptions are limited to what the supplied footage shows. Release dates, sales figures, engine choices and unconfirmed development credits are intentionally omitted.

## GitHub Pages

GitHub Pages serves static files and cannot run the Sites Worker. The previous branch publication had no `index.html`, causing the root URL to return 404.

The `Deploy portfolio to GitHub Pages` workflow builds and publishes `dist/client` on pushes to `main`. In repository Settings > Pages, select **GitHub Actions** as the publishing source. The workflow obtains the URL prefix from Pages, so the repository site uses `/portfolio` and a custom-domain root can use an empty prefix.

Use Node 22 (`.nvmrc`) and `npm run build:pages` for a local Pages build. Node 24 on Windows can hit a native shutdown assertion in the installed Vinext static exporter; the validated runtime and CI use Node 22. The build requires `index.html` and checks that all local HTML asset references resolve before deployment. It also adds `.nojekyll` for the `_next` asset directory.

Pages mode uses static export with `assetPrefix`; the single page uses native anchors and does not require subpath router navigation. The installed Vinext beta's `basePath` export requests `/` instead of the prefixed route and receives 404, so it is deliberately avoided. Public images, video sources, posters and résumé links use `lib/asset-path.ts`. The build normalizes the generated asset directory for Pages' repository mount point.

`npm run dev` and `npm run build` retain the local/Sites configuration and root asset URLs.

## Sites connection

The existing `.openai/hosting.json` identifies the original Site. On 2026-09-07, Sites returned `project_not_found` for that ID; both owner and editor discovery returned empty lists. Restore the connection to the original account/workspace before publishing. Do not register a duplicate or replace the project ID to bypass that error.

Once access is restored, follow the Sites hosting workflow: validate, commit and push the exact source, package the build, save a version and deploy to the requested audience. Do not store source credentials in the repository.
