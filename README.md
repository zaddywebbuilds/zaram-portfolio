# Zaram Digital Solutions, portfolio

Static Next.js site. No database, no backend, no platform rent. Builds to plain
HTML, CSS and JS in `out/` and deploys to GitHub Pages.

## Run it

```
npm install
npm run dev
```

## Build it

```
npm run build
```

The whole site lands in `out/`.

## Where the content lives

Nothing is hardcoded in a component. To change the site, change data.

| File | What it holds |
| --- | --- |
| `src/data/projects.ts` | Every build. Adding one is a single object in the array. |
| `src/data/caseStudies.ts` | The three deep case studies. |
| `src/data/site.ts` | Headline, stats, capability matrix, process, FAQs, contact fields. |

### Adding a build

Append an object to `projects` in `src/data/projects.ts`:

```ts
{
  slug: "new-client",
  name: "New Client",
  repo: "new-client",          // omit and set `private: true` if closed source
  category: "websites",         // websites | software | bots | extensions | crm | ai
  line: "What it did for them, in one sentence.",
  stack: ["Next.js", "TypeScript"],
  place: "Lagos, Nigeria",
  shipped: "2027-01",
  featured: true,               // show it on the index without expanding
}
```

The manifest grid, the category counts, the filters and the shipping cadence
chart all read from that array, so they update on their own.

### Adding screenshots

Drop images in `public/shots/` and set `shot: "/shots/name.webp"` on the
project. Until then each card draws a labelled placeholder frame, so the gap is
visible rather than broken. WebP or AVIF, roughly 1600 by 1000.

## Configuration

| Environment variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_BASE_PATH` | Set to `/repo-name` when hosting on a GitHub Pages project path. Leave unset for a custom domain or a `username.github.io` site. |
| `NEXT_PUBLIC_FORM_ENDPOINT` | A Formspree or similar POST endpoint for the contact form. With none set, the form falls back to opening a prefilled email instead of pretending to submit. |

## Deploying to GitHub Pages

A workflow is included at `.github/workflows/deploy.yml`. Push to `main`, then
in the repository settings set Pages to deploy from GitHub Actions.

For a project path such as `username.github.io/zaram-portfolio`, set the
repository variable `NEXT_PUBLIC_BASE_PATH` to `/zaram-portfolio`. For a custom
domain, leave it unset and add a `CNAME` file to `public/`.

Also update `site.url` in `src/data/site.ts`, since the sitemap, canonical URLs
and social card all read from it.

## Notes

- Fonts are self-hosted in `public/fonts`. There are no runtime CDN requests.
- The social card at `public/og.png` was generated once; regenerate it if the
  headline changes.
- Dark is the default theme, light is a designed alternative, and the choice is
  stored in `localStorage` under `zaram-theme`.
- Everything respects `prefers-reduced-motion`. Reveals, the grid fill and the
  counters all land instantly when motion is off.
