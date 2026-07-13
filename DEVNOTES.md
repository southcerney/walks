# Development Notes

## Project overview

A single-page static website presenting five circular village walks around South Cerney,
created by Roger Scott. The site provides two actions per walk: a link to the parish council
page (PDF and map for that walk), and a downloadable GPX file for import into walking apps
(Komoot, Outdooractive, etc.).

Live at: `walks.cotswoldlakes.org.uk`

## Tech stack

- **Astro 6** -- static site generator, no framework, zero client-side JavaScript
- **Cloudflare Workers** -- hosting via Wrangler with a static asset binding (`ASSETS`)
- **pnpm** -- package manager (v10)

## Architecture

Astro builds a fully static `dist/` directory (just `index.html`, favicon, and GPX files).
A thin Cloudflare Worker (`src/worker.js`) sits in front of the static assets and overrides
response headers for `/gpx/*` requests to set `Content-Type: application/gpx+xml` and
`Content-Disposition: attachment; filename="..."`. This ensures browsers and mobile apps
treat GPX files as downloads rather than rendering them as XML text.

```
Request → Cloudflare Worker → env.ASSETS (static files in dist/)
                │
                └─ /gpx/* → rewrite Content-Type + Content-Disposition headers
```

No database, no server-side rendering, no KV, no Cloudflare Images. The Worker only
manipulates headers; all content is pre-built at deploy time.

## Project structure

```
walks/
  astro.config.mjs        Astro config (plain static output, no adapter)
  wrangler.json            Cloudflare Workers config (asset binding + custom domain)
  package.json             Scripts: dev, build, deploy
  src/
    worker.js              Cloudflare Worker entry point (GPX header overrides)
    layouts/
      Layout.astro         Base HTML shell, global CSS
    pages/
      index.astro          Single page: intro, walk cards grid, footer
    components/
      WalkCard.astro       Card component with PDF & map, and GPX action buttons
    data/
      walks.ts             Walk definitions (names, descriptions, GPX filenames, links)
  public/
    gpx/                   GPX route files (created from Garmin Connect)
    favicon.svg            Walking-themed SVG favicon
```

## Design decisions

### Accessibility for older users

- Base font size 18-19px (19px on mobile), line-height 1.6
- High-contrast colours: dark text on warm off-white background
- Large touch targets: buttons are full-width on mobile with min-height 3.1rem
- No JavaScript required for core functionality (all links are plain `<a>` tags)
- Focus-visible outlines (3px blue) for keyboard navigation
- System font stack (Arial/Helvetica) for clarity

### No Cloudflare adapter

The project originally used `@astrojs/cloudflare` but this pulled in Cloudflare KV
(for sessions) and Cloudflare Images (for image processing) -- neither of which are
needed. Removing the adapter simplified the build from ~7s to ~1.2s and eliminated
unnecessary bindings. The Worker script handles the only server-side concern (GPX headers).

### External links open in new windows

All links to the parish council website use `target="_blank"` with
`rel="noopener noreferrer"` and include "(new window)" in the button text so users
know they will leave the site. This prevents older users from getting trapped on the
linked page with no obvious way back.

### Per-walk anchor links

The Parish Council site (Google Sites) has heading anchors like `#h.inrbh7blpfpc`.
Each walk's "View on parish council site" button links directly to that walk's section
rather than the top of the page (PDF and map are both on that same page). These anchors
were extracted from the live HTML and are defined in `src/data/walks.ts`.

### GPX download approach

The GPX download button is a plain `<a download="filename.gpx">` link. The Worker
sets `Content-Disposition: attachment; filename="..."` on `/gpx/*` responses.

On Android, this triggers the system download manager and offers to open the file in
installed walking apps. On iOS, the file downloads to Safari's Downloads folder; the
user then taps it and iOS offers compatible apps.

A Web Share API approach was attempted for iOS (to show the share sheet immediately
with Komoot/Outdooractive) but abandoned. iOS uses MIME-to-UTI mapping to decide which
apps appear in the share sheet, and GPX's non-standard MIME type (`application/gpx+xml`)
does not reliably map to the `com.topografix.gpx` UTI. The result was a share sheet
that showed generic apps but not walking apps.

## Local development

```
pnpm install
pnpm dev          # starts Astro dev server at localhost:4321
```

## Deployment

```
pnpm run deploy   # builds with Astro then deploys via wrangler
```

The custom domain `walks.cotswoldlakes.org.uk` is declared in `wrangler.json` and
registered automatically on each deploy. The domain must be active in the Cloudflare
account.

## Adding or editing walks

Edit `src/data/walks.ts`. Each walk has:

- `name` -- displayed as the card heading
- `slug` -- used for HTML id attributes
- `description` -- one sentence shown on the card
- `gpxFile` -- filename in `public/gpx/` (convention: `south_cerney_<name>.gpx`)
- `externalPageUrl` -- parish council page URL with heading anchor

Place the corresponding `.gpx` file in `public/gpx/` and redeploy.

## Security audit

Performed 2026-05-08. No secrets, credentials, API keys, tokens, or passwords found
in any tracked file. The `.gitignore` covers:

- `.env` / `.env.*` (dotenv secrets)
- `.dev.vars` (Wrangler local secrets)
- `.wrangler/` (Wrangler local state / deploy cache)
- `.astro/` (generated type files)
- `node_modules/`, `dist/` (dependencies and build output)

The `wrangler.json` contains only the Worker name, asset directory, and the public
custom domain -- no account IDs or API tokens. Cloudflare authentication is handled
by `wrangler login` which stores tokens in `~/.wrangler/`, outside the repository.
