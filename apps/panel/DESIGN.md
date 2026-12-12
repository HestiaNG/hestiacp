# Panel design — WebHosting.coop theme deltas

Operate mode. The grand source is `DESIGN.md` in
[WebHostingCoopTeam/whc-theme](https://github.com/WebHostingCoopTeam/whc-theme)
(the `@webhostingcoop/whc-theme` package): palette, Raleway, radii,
gradient, presets, and the cross-site chrome contract live there and
are consumed, not re-decided, here. This file records only how the
HestiaNG panel applies them.

## Activation

The WHC treatment is a Hestia theme named `webhostingcoop`, selected
exactly like `dark`/`flat`/`vestia`: system `THEME` in Server
settings, or per-account theme. Theme discovery is filesystem-based
(`bin/v-list-sys-themes` scans `*.min.css`; the panel's edit/server
and user pages map the API list), so there is no registry to update.
The install default is **not** changed by this theme (installers
write `THEME=dark`); making `webhostingcoop` the install default is
a separate product decision.

Everything WHC is gated on `theme === "webhostingcoop"`
(`WHC_THEME` in `lib/panel.ts`): other themes render byte-identical
chrome. The one exception is CSS bundling — `tokens.css` and
`components.css` from whc-theme ship in the panel bundle regardless
(Next bundles per import graph, not per runtime branch), but they
only define `--whc-*` variables and `.whc-*` classes that no other
theme consumes.

## Layers

1. **`web/css/src/themes/webhostingcoop.css`** — the theme proper, an
   override layer on `default.css` like `dark`/`flat`/`vestia`. Every
   Hestia variable is mapped to WHC tokens as
   `var(--whc-*, <brand fallback>)`, plus component overrides: brand
   gradient top bar with copper rule, surface main menu with copper
   active tab, copper pill primary buttons (black text), surface
   secondary buttons, deep-blue table headers, surface row hover,
   primary focus rings, gradient login with copper-topped card,
   gradient footer, alerts, badges, tabs, modal. Because the values
   route through `--whc-*`, the PHP panel (no tokens loaded) renders
   the light brand from the fallbacks, and the Next panel recolors
   live when a preset sets the variables. Bundled by
   `scripts/build-theme.mjs` to the committed
   `public/hestia/themes/webhostingcoop.min.css` (drift-gated by
   `theme:check`); the root `build.js` picks it up for the PHP panel
   the same way.
2. **`html.whc-panel` scope in `app/globals.css`** — only what the
   theme layer cannot reach: the panel's compat classes (`.card`,
   gauges, `table.grid`), the bare unauthenticated layout (the panel
   has no `.page-login` body class, so the login gradient/centering
   lives here), the stacked login card (Hestia's side-by-side flex
   crams the wide WHC wordmark), the white logo variant below 480px,
   and hiding the top-bar search on phones (chooser + wordmark leave
   no usable room).
3. **React chrome** (`components/WhcChrome.tsx`,
   `components/LoginLogo.tsx`, root layout, login page) — WHC
   wordmark in the top bar, `ThemeProvider` + `ThemeChooser` in the
   top-bar right and on the login card, `themeInitScript` in `<head>`
   (no-FOUC preset restore), Raleway via a Google Fonts `<link>`
   (not `next/font`: no build-time fetch, only WHC pages pay),
   WHC favicon (`whc-mark.svg`), "Welcome to WebHosting.coop",
   cross-site footer/login links (webhosting.coop, townhall, blog,
   dev). Preset persistence is the package's: a
   `Domain=.webhosting.coop` cookie on WHC hosts, localStorage
   elsewhere — the pick follows the user across WHC sites.

Logo assets live in `web/images/` (`whc-logo.svg` light wordmark,
`whc-logo-header.svg` white wordmark for the gradient top bar and
mobile login, `whc-mark.svg` square mark for the favicon) and are
copied into the panel by `build-theme.mjs` under the same drift gate
as Hestia's own logos.

## Presets and derived colors

whc-theme presets keep the scale anchors (`--whc-primary-700`,
`--whc-accent-700`, …) fixed and flip the semantic tokens
(`--whc-text`, `--whc-bg`, `--whc-surface`, `--whc-ink`,
`--whc-muted`, `--whc-primary`). Text colors therefore derive by
mixing brand hues toward `--whc-text`, which flips with the preset:

- link: `color-mix(in srgb, var(--whc-primary) 75%, var(--whc-text))`
- link hover / active tab: `color-mix(in srgb, var(--whc-accent-500) 55%, var(--whc-text))`
- hover tints mix `--whc-primary` toward `--whc-surface` instead of
  using the fixed light scale steps.

## Contrast (WCAG AA, measured)

Light palette, all text pairs ≥ 4.5:1: body `#333` on `#f8f7f4`
11.79, heading ink `#003c5a` on bg 10.93, link (75% mix) 6.31,
hover (55% mix) 4.80, muted `#5f737d` on bg 4.63 / surface 4.60,
white on top-bar gradient `#083f59` 11.26 / `#0c719e` 5.42, black
on copper `#f58220` 8.10 / amber hover 10.22, white on table header
`#003c5a` 11.71, badge `#8a3a12` on `#fceccb` 6.68, white on alerts
info 9.00 / danger 6.54 / success 5.13, footer amber `#fad35c` on
the footer's dark gradient end 7.79. Amber on the gradient's light
end is only 3.75, so logout and mobile login links are white and
the footer gradient runs dark→deep instead of dark→primary.

Dark preset (`whc-dark`): link mix 6.35 on bg / 5.37 on surface,
hover mix 8.65 / 7.33. Other presets inherit the same derivations;
spot-check new presets against the pairs above before shipping them
as panel defaults.

## Known limits

- **Document title** stays "HestiaCP (Next.js panel)": Next metadata
  is static and cannot see the per-request theme. The favicon and
  all in-page branding do swap. A `generateMetadata` reading the
  session/sys-config could close this; it would make every route's
  metadata dynamic.
- The PHP panel gets the CSS layer only (fallbacks = light brand);
  preset chooser, wordmark swap, and Raleway are Next-panel features.
- `whc-theme` is pinned `^0.1.4`; bump when the 0.1.5 `hestia`
  export lands and fold any panel-side duplication into it.
