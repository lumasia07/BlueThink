# BlueThink — The Art of Limitless

Website for BlueThink, a strategic communications and creative production house.

- **Next.js** (App Router) with static export (`output: "export"`)
- **Tailwind CSS v4** for styling; **Outfit** for UI and headings, **Montserrat** (the logo typeface) for the wordmark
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
| `app/page.tsx` | Homepage: previews of every section |
| `app/{about,expertise,work,approach,industries,contact}/page.tsx` | In-depth inner pages |
| `app/layout.tsx`, `app/template.tsx` | Shared shell (header, footer, backdrop) and page-enter fade |
| `components/SmoothScroll.tsx` | Lenis smooth scrolling, parallax (`data-speed`), scroll progress, deep-link scrolling |
| `components/Reveal.tsx`, `components/Words.tsx` | Scroll-triggered fade-ins, image unmasking, word-by-word headings |
| `components/CardStrip.tsx` | Card row that glides left as you scroll (swipeable on touch) |
| `app/globals.css` | Tailwind import, light/dark theme tokens, a few custom effects |
| `components/ui.tsx` | Shared Tailwind class recipes and small UI pieces |
| `lib/content.ts` | Services, work, process, industries copy |
| `components/` | Header, theme toggle, logo, accordion, inquiry form |
| `public/brand/` | Transparent logo marks for light/dark (built by `npm run logos` from `scripts/logo-source.jpg`) |
| `public/images/` | Site photos from Pexels (free under the [Pexels License](https://www.pexels.com/license/)); re-download with `bash scripts/fetch-photos.sh` |

## Deploy notes

The base path is `/BlueThink` when built in GitHub Actions. For a custom domain, set `BASE_PATH=""` in the workflow's build step and add a `public/CNAME` file.

## Before public launch

- Connect the inquiry form to a real endpoint (it currently prepares a copyable summary and sends nothing).
- Add verified contact details, socials, privacy policy and terms.
- Confirm the business location; the site is location-neutral until then.
- Replace stock photos with approved BlueThink work when available.
