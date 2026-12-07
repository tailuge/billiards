# Sitemaps

Two static sitemaps, one per host. No sed, no generators.

| Host | File | Maintained in | URLs |
| --- | --- | --- | --- |
| `billiards.tailuge.workers.dev` | `dist/sitemap.xml` | this repo | 5: `/`, `/lobby`, `/map/`, `/reveal/`, `/speedrun/` |
| `tailuge.github.io` | `sitemap.xml` | `../tailuge.github.io` | 34: hub `/` + 33 game pages |

Rule: a page appears only in the sitemap of its canonical host.

The GitHub sitemap belongs in the sibling repo. That repo already serves the host root, `/robots.txt` and `/sitemap.xml`; the game repo cannot place a file there.

## Canonical map

- Game pages `/`, `/lobby`, `/map/`, `/reveal/`, `/speedrun/` → `https://billiards.tailuge.workers.dev/...`.
- Everything else → `https://tailuge.github.io/billiards/dist/<path>` (clean URL, no `.html`).
- Hub `https://tailuge.github.io/` stays self-canonical. It is a different page from the game root.

Clean GH URLs already return 200 (`/billiards/dist/about`, `/lobby`, `/itch/itch-pool` checked).

## 1. Cloudflare sitemap

Replace tracked `dist/sitemap.xml` (currently 36 stale URLs, GH host, `xhtml:link` alternates). Keep it committed and correct:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://billiards.tailuge.workers.dev/</loc>
    <lastmod>2026-11-27</lastmod>
  </url>
  <url>
    <loc>https://billiards.tailuge.workers.dev/lobby</loc>
    <lastmod>2026-11-30</lastmod>
  </url>
  <url>
    <loc>https://billiards.tailuge.workers.dev/map/</loc>
    <lastmod>2026-11-30</lastmod>
  </url>
  <url>
    <loc>https://billiards.tailuge.workers.dev/reveal/</loc>
    <lastmod>2026-11-30</lastmod>
  </url>
  <url>
    <loc>https://billiards.tailuge.workers.dev/speedrun/</loc>
    <lastmod>2026-11-26</lastmod>
  </url>
</urlset>
```

`dist/robots.txt` → `Sitemap: https://billiards.tailuge.workers.dev/sitemap.xml`.

`sitemap:cf` becomes a no-op, because the Cloudflare deploy config calls it:

```json
"sitemap:cf": "true"
```

`build:cf` stays as it is.

## 2. GitHub sitemap

Edit `../tailuge.github.io/sitemap.xml` in place, in that repo:

- delete `https://tailuge.github.io/billiards/dist/` (game root, canonicals to CF)
- delete `https://tailuge.github.io/billiards/dist/lobby` (canonicals to CF)
- delete `.../map/`, `.../reveal/`, `.../speedrun/` (game pages, canonicals to CF)
- `/billiards/dist/2p`, `/embed`, `/multi` are dev helpers: in neither sitemap
- keep `/` and the other 33 entries, keep their real `lastmod` values

No copy script, no `sitemap:gh`, no file in this repo. Its `robots.txt` already points at `https://tailuge.github.io/sitemap.xml`.

Tradeoff accepted: page URLs live in this repo, the sitemap that lists them lives in the sibling. A page added here needs a second edit there. The same is already true of the hub page.

## 3. Canonical tags

19 pages have no canonical at all and must gain one:

`2p`, `blog1`–`blog4`, `chinese`, `dutch`, `embed`, `german`, `itch/itch-{pool,sagu,speedrun,three}`, `japanese`, `korean`, `multi`, `spanish`, `turkish`, `vietnamese`. (`2p`, `embed`, `multi` still get a canonical, they are just not listed in any sitemap.)

16 pages currently canonicalise to CF and must repoint:

`about`, `arena`, `challenge/`, `eightball`, `exam/`, `exam/{libre,sagu,snooker,threecushion}`, `fit/research{,-japanese,-korean}`, `nineball`, `practice`, `snooker`, `threecushion`.

`diagrams/diamond.html` already points at GH. `index.html`, `lobby.html`, `map/`, `reveal/` and `speedrun/` stay CF.

`og:url` now equals the canonical on every page. JSON-LD `url`/`@id` still claim CF on most pages; same sweep if you want no conflicting signals, otherwise leave.

Internal links stay absolute to CF for now. Optional later: make them root-relative so each host links to itself.

## 4. Workflow

`.github/workflows/main.yml`:

- remove `cp dist/sitemap.xml sitemap.xml` — `dist/sitemap.xml` is now the CF file and must not become the GitHub sitemap
- remove `cp dist/robots.txt robots.txt` — it lands at `/billiards/robots.txt`, which crawlers never read; host robots is `../tailuge.github.io/robots.txt`

## 5. IndexNow

`test/indexnow.mjs` reads `dist/sitemap.xml` and keeps `<loc>` URLs containing the CF host. With the trim it submits 5 URLs. All GH-canonical pages stop being submitted.

Options, cheapest first:

1. Leave it. CF publishes 5 URLs only; Search Console covers GH.
2. Point it at `../tailuge.github.io/sitemap.xml` with host `tailuge.github.io`. Needs the key file at `https://tailuge.github.io/3d6704c08f334c5d8d13537fd318c927.txt`, i.e. a copy of `dist/3d6704c08f334c5d8d13537fd318c927.txt` in the sibling repo.
3. Support both: `node test/indexnow.mjs ../tailuge.github.io/sitemap.xml --host tailuge.github.io` and `node test/indexnow.mjs dist/sitemap.xml --host billiards.tailuge.workers.dev`, submitting per host with that host's key file.

Do not submit both hosts for the same page. IndexNow is per-host and does not read canonicals; submitting CF copies of GH-canonical pages works against consolidation.

Static sitemaps also fix the old habit of stamping every `lastmod` with today. Dates now change only when a page changes.

## Order

1. Write `dist/sitemap.xml`, fix `dist/robots.txt`.
2. Add/repoint canonicals (35 pages).
3. Make `sitemap:cf` a no-op, fix the workflow.
4. Edit `../tailuge.github.io/sitemap.xml`, commit/push that repo.
5. Deploy CF, then GH.
6. Verify: `curl -s https://billiards.tailuge.workers.dev/sitemap.xml`, `curl -s https://tailuge.github.io/sitemap.xml`. Both valid XML, right hosts, 5 and 34 URLs.
7. Search Console: resubmit both sitemaps. IndexNow once, GH host first.

## Risks

- Canonical to GH makes GH the indexed copy. CF pages lose their own rankings. That is the goal, but expect a dip while it settles.
- GH Pages serves extensionless URLs today; if that ever changes, all GH canonicals break.
- The sibling sitemap can drift when pages are added here, since nothing checks it.
- CF duplicates stay reachable and crawlable via old links. 301s on CF for the 33 GH-canonical paths would consolidate faster, at the cost of pushing users to the slower host.
