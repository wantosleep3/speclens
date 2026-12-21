# Versioning

## Semantic Versioning

SpecLens follows [Semantic Versioning](https://semver.org/spec/v2.0.0.html):

- **MAJOR** — breaking changes to the public workflow or API routes
  (for example removing a search flow from the UI).
- **MINOR** — new features that keep existing behaviour working
  (new grading tiers, sorting, adjustable rules).
- **PATCH** — bug fixes and copy/UI corrections with no new feature.

Pre-1.0 history is not rewritten; v1.0.0 (2026-12-05) was the first
GitHub backup of the live deployment, v1.1.0 (2026-12-17) promoted
the DigiKey main flow, and v1.2.0 (2026-12-18) is the single-search
workbench.

## Versions and deployments

The live demo is a Cloudflare Worker. Each production deploy is
recorded internally with a deployment-args file (`deploy_argsNN.json`,
not committed) that captures the exact code blob and bindings used.
The mapping that matters publicly is:

| Version | Date | Live form |
|---|---|---|
| 1.0.0 | 2026-12-05 | Mouser/datasheet evidence flow |
| 1.1.0 | 2026-12-17 | DigiKey main flow + datasheet flow (two search boxes) |
| 1.2.0 | 2026-12-18 | Single-search workbench |
| 1.2.1 | 2026-12-21 | Tolerance defaults to ±0% (direction preset, relaxation is the engineer's call) |

A version is only tagged in [CHANGELOG.md](../CHANGELOG.md) after the
deployed page has been read back and exercised on the real user path.
Unreleased work stays under `## [Unreleased]`.

## CHANGELOG rules

- Keep a Changelog format: Added / Changed / Verified / Known issues.
- Numbers must come from an actual run (sample count, pass/fail,
  recall, grade distribution); never round a derived figure into a
  measured one.
- Known issues are written down in the same release that introduces
  or discovers them; limitations are not hidden to make a release
  look cleaner.
- Each release links its notes in `docs/releases/` when they exist.

## Release checklist

1. Self-test on the real user path: every sample through the full
   chain (identity → rules → candidates → grading → compare → reply),
   not just the first step. Report pass/fail counts and reasons.
2. Budget API/AI quota before exhaustive tests.
3. Secret scan the whole repository: no hardcoded keys, tokens, or
   passwords; credentials only via encrypted environment secrets.
4. `node --check src/worker.js`.
5. Update README, CHANGELOG, product/validation docs with verified
   numbers only; state what was not verified.
6. Deploy, read back the live page, and re-run the browser path.
7. Push to GitHub and read back the commit and key documents.
