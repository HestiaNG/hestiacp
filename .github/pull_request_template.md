## What

<!-- One or two sentences: what this changes and why. -->

## Fork or upstream?

- [ ] HestiaNG fork-only (`apps/panel/`, `packages/hestiacp_lib/`,
      fork CI/hygiene) — no upstream-owned files touched
- [ ] Touches upstream HestiaCP files — explain why below, and note
      whether the change should also go upstream to
      hestiacp/hestiacp

## Verification

<!-- Commands run and their results. For panel changes, the usual
     gates are the ones in .github/workflows/hestiang.yml: frozen
     install, lib tests, typecheck, i18n/WebApp/theme freshness,
     production build, deploy-bundle smoke. Say plainly what was
     NOT run (e.g. no live Hestia install). -->

- [ ] `pnpm --filter @hestiacp/lib test`
- [ ] `pnpm --filter @hestiacp/lib typecheck` and
      `pnpm --filter @hestiacp/panel typecheck`
- [ ] `pnpm --filter @hestiacp/panel build`
- [ ] Not applicable / other (explain above)
