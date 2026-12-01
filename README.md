# mateussgn.com

Personal site of Mateus Santana, Senior Software Engineer.

Built with Next.js (App Router), React and TypeScript, exported as a static site. No server is needed, so the same build runs on GitHub Pages and on Hostinger.

## Environments

| Environment | URL | Indexed by search engines |
| --- | --- | --- |
| Staging | https://mateussgn.github.io | No |
| Production | https://mateussgn.com | Yes |

The difference lives in two build-time variables, never in code:

| Variable | Staging | Production |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_ENV` | `staging` | `production` |
| `NEXT_PUBLIC_SITE_URL` | `https://mateussgn.github.io` | `https://mateussgn.com` |

Staging is deployed by `.github/workflows/deploy.yml` on every push to `master`. Pull requests only run the build as a check.

## Running locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/
npm start        # serves out/ to check the production build
```

## Editing content

Text and data live in `src/content/`, separate from the layout:

- `profile.ts`: name, headline, the one-line intro under it, the background line that opens the stack section, short facts and links
- `stack.ts`: the stack list, in display order
- `work.ts`: the Key projects rows; the first is opened as a case, with its before-and-after `figures` set large
- `experience.ts`: jobs for the Experience table and its to-scale timeline (newest first, dates as `YYYY-MM`)
- `about.ts`: the About text, education and certification

`principles.ts` and the `freelance` export in `about.ts` aren't shown right now; they're kept so those sections can come back.

## Light and dark

The site follows the visitor's device setting, and the sun/moon button in the header overrides it (the choice is stored in the browser). Both palettes are OKLCH variables in `src/app/tokens.css`; components only use the variables. The share card, icons and browser theme colour can't read CSS, so `src/lib/palette.ts` mirrors the main colours as hex: change both together.

## Design

The look comes from the [Hallmark](https://github.com/nutlope/hallmark) design skill, theme Studio: cool proof paper with a dot grid, Hedvig Letters Serif headings over Geist, one orange used for the main button and for construction lines. The hero headline sits on guide lines placed by the browser at the font's real ascender, cap height, x-height, baseline and descender. `src/app/tokens.css` and `src/app/base.css` come from Hallmark's scaffold; the comment block at the top of `globals.css` records the design decisions.

## CV and photo

- CV: put the PDF at `public/cv/Mateus-Santana-CV.pdf`. The "Download CV" links appear only once that file exists.
- Photo: put a square JPEG (600 × 600 px or more) at `public/photo/mateus-santana.jpg`. It appears in the About section, crop-marked; until then nothing stands in for it.

## Project layout

```
src/
  app/          layout, page, robots.txt and sitemap
  components/   one component per section, each with its CSS module
  content/      editable content and its types
  lib/          dates, fonts for generated images and environment settings
```
