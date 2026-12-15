# Maysano brand kit

Version 1.0 · December 2026 · Maysano Color 2.0 (Green1 2.0)

Everything you need to present Maysano consistently. The full rules are in the Maysano brand guidelines on the Maysano website; this kit holds the files.

## What's inside

| Folder | Contents |
|---|---|
| `logos/svg` | Full logo, symbol and wordmark in colour, white and black, plus the brown and pink wordmarks. Vector, with clear space built in. |
| `logos/png` | The same logos as PNG at 1× (383 px wide) and 4× (1532 px wide), transparent backgrounds. |
| `favicons` | `favicon.ico` (16, 32, 48 px), SVG favicons in colour, white and black, PNGs at 16, 32, 48, 192 and 512 px, and a 180 px Apple touch icon. |
| `illustrations/light` | The four brand illustrations and three spot illustrations (roles, principles, standard) for light backgrounds. SVG and PNG. |
| `illustrations/dark` | The same set for dark backgrounds. SVG and PNG. |
| `colours` | `maysano-colours.css` (CSS variables), `maysano-colours.json` (all values), `maysano-colours.ase` (Adobe swatches: Illustrator, Photoshop, InDesign). |
| `FONTS.md` | Where to get Sansation and Courier Prime. |
| `LICENSES.md` | Font, icon and brand-asset terms. |

Deck templates (light and dark), the deck style guide and the one-pager are separate downloads on the brand page.

## Which logo

- **Colour** on white and light backgrounds.
- **White** on dark, colour or photo backgrounds.
- **Black** for one-colour print, on the sage brand colour, and on white below 120 px wide.
- Keep clear space of one-eighth of the logo's width on every side. The files include it: don't crop them.
- Minimum sizes: full logo 120 px / 25 mm, wordmark 100 px / 20 mm, symbol 24 px / 8 mm.

## Favicon snippet

Put `favicon.ico`, `Maysano-favicon-color.svg` (renamed `favicon.svg`) and `Maysano-apple-touch-icon.png` (renamed `apple-touch-icon.png`) in the site root:

```html
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
```

## Using the CSS

```html
<link rel="stylesheet" href="maysano-colours.css">
```

- Build pages with the `--mys-brand-*` roles (`--mys-brand-page`, `--mys-brand-text`, `--mys-brand-fill`, …). They switch to dark values with `data-theme="dark"` on `<html>`, or automatically when the visitor's system is set to dark (unless the page sets `data-theme="light"`).
- Every ramp is there too, as `--mys-<role>-<step>`: `--mys-primary-500` is sage, `--mys-neutral-900` is ink, steps 25 to 950.
- Type and radius values are included as `--mys-text-*` and `--mys-radius-*`.
- Charts use three series colours only: `--mys-brand-chart-1` (brown), `--mys-brand-chart-2` (purple), `--mys-brand-chart-3` (blue). Group any further categories into "Other" with `--mys-brand-chart-other` (grey).

## Questions

Nazia Hasan, Product Experience Manager · nazia@datamaestroacademy.com
