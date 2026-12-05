# BlueThink — The Art of Limitless

Website for BlueThink, a Nairobi-based strategic communications and creative production house.

- **Next.js** (App Router) with static export (`output: "export"`)
- **Montserrat** — the logo typeface — loaded through `next/font`
- **Light & dark mode**: follows the system on first visit, toggle in the header, choice saved in `localStorage`
- Live at **https://lumasia07.github.io/BlueThink/**, served by GitHub Pages from the `gh-pages` branch. Publish changes with `npm run deploy`

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in ./out
```

## Structure

| Path | What |
| --- | --- |
| `app/page.tsx` | Page sections |
| `app/globals.css` | Design system, light/dark tokens |
| `lib/content.ts` | Services, work, process, industries copy |
| `components/` | Header, theme toggle, logo, accordion, inquiry form |
| `public/brand/` | Transparent logo marks for light/dark (built by `npm run logos` from `scripts/logo-source.jpg`) |
| `public/images/` | Site imagery |

## Deploy notes

The base path is `/BlueThink` when built in GitHub Actions. For a custom domain, set `BASE_PATH=""` in the workflow's build step and add a `public/CNAME` file.

## Before public launch

- Connect the inquiry form to a real endpoint (it currently prepares a copyable summary and sends nothing).
- Add verified contact details, socials, privacy policy and terms.
- Replace concept imagery with approved BlueThink work.
