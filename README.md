# walks
Static website for Roger Scott's GPX files

## Roger's Notes
I have 'put together' five local walks around South Cerney, all around 2 - 4 miles in length. They are aimed at visitors to show them the village and all officially start and end at Fenton's (to get some business) but could start and end anywhere as they are circular walks. The original idea was to have them printed out and left in various places round the village but life has moved on and now it is to be online only. The walks in their pdf format are descriptive and explain features and history of the village as you walk around. These 5 files have been placed on the Parish Council website and are available for anybody to download and use. However many people use walking Apps and just want to download and import a .gpx file into their own App and use that for navigation. I use Outdoor Active.
https://www.southcerney.org.uk/village-links/village-walks

## Implementation

Astro 6 static site deployed to Cloudflare Workers (with static asset binding).

```
pnpm install
pnpm dev       # local dev server
pnpm deploy    # build + deploy to Cloudflare Workers
```

GPX files are served with `Content-Type: application/gpx+xml` and `Content-Disposition: attachment`
via a thin Worker script (`src/worker.js`) so browsers and walking apps treat them as downloads.

## Custom domain

`walks.cotswoldlakes.org.uk` is declared in `wrangler.json` as a Workers custom domain and is
registered automatically on every `pnpm run deploy`. The domain must be active in your Cloudflare
account for this to succeed.

## Visitor flow

Visits walk page. For each walk, sees:
- View PDF (new window)
- View on Map (new window)
- Download GPX

Taps Download GPX. Phone offers:
- Open in Outdooractive
- Save to device
