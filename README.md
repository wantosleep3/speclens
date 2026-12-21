# SpecLens

**Component Replacement Copilot** — enter a part number, get an evidence-backed replacement shortlist.

[![License: MIT](https://img.shields.io/github/license/wantosleep3/speclens)](LICENSE)
[![Live demo](https://img.shields.io/badge/demo-live-brightgreen)](https://datasheet-intelligence.buwygfimb.workers.dev/)

SpecLens answers the question FAEs and buyers ask every day: *"This part is unavailable / too expensive / EOL — what can replace it, and can you prove it?"*

Give it an MPN in the single search box. SpecLens identifies the part on DigiKey, reads structured parameters, shows core/secondary parameter rules with allowed ranges, recalls same-family candidates, grades them, compares parameters side by side (check up to 3 candidates), and drafts a customer reply after you confirm a selection:

- **Direct replacement** — core parameters pass, same package
- **Upgraded** — core parameters pass and at least one is better
- **Package alternative** — electrically close, different package
- **Similar** — something is worse, missing, or unverified
- **Not a replacement** — fails a hard parameter

**Live demo:** https://datasheet-intelligence.buwygfimb.workers.dev/

**Documentation:** [Product document](docs/product.md) · [v1.2.1 release notes](docs/releases/v1.2.1.md) · [v1.2.0 release notes](docs/releases/v1.2.0.md) · [Versioning](docs/versioning.md) · [DigiKey validation](docs/digikey-validation.md) · [Changelog](CHANGELOG.md)

## Features

- **Single-search workbench** — one MPN box with a category-grouped preset dropdown (about 47 typical parts, 12 categories), clear button, staged progress, and collapsible history.
- **Parameter rules you can adjust** — core/secondary rules with direction and allowed range; edit in the Control column and Apply to re-grade candidates instantly, without a new search.
- **Price-aware shortlist** — DigiKey unit-price pills, sort by Match score / Price: low to high / Best value.
- **Why DigiKey first** — the earlier datasheet-parsing flow can exhaust the Workers AI free allocation during repeated full-chain tests; structured parameters are the low-cost screening layer, datasheet confirmation remains the engineer's final step.

- **Datasheet-first, not listing-first** — parameters come from the manufacturer's PDF, each with the page it was read from; click a source and the datasheet opens at that page.
- **14 part categories** — MOSFETs, LDO regulators, op-amps, MLCC capacitors, diodes, BJTs, resistors, inductors, crystals & oscillators, LEDs, TVS / ESD protection, ferrite beads, fuses, thermistors. The category is detected automatically from the distributor's product description.
- **Key-parameter specs** — for each part, an acceptance spec (hard / secondary, direction, tolerance) is generated and validated server-side, with deterministic per-category floors so a degraded spec can never silently drop a safety-critical parameter.
- **Real candidate recall** — candidates are found with the Mouser Search API by part-family root, then filtered by decoded values (output voltage, capacitance, resistance, inductance, frequency, impedance…) taken from descriptions and MPN codes, because the API offers no parametric filtering.
- **Deterministic grading** — grading is code, not vibes: the same inputs always produce the same grade, with the parameter comparison shown.
- **Preset demo mode** — 8 hand-verified parts (2 per category across MOSFET / LDO / op-amp / MLCC) with real datasheet parameters baked in, so the demo never depends on AI quota. Any other MPN runs the live pipeline.

## How it works

```
MPN ──► Mouser identity match ──► datasheet PDF ──► parse ──► parameter extraction
                                                              (Workers AI toMarkdown
                                                               → Docling → PDF.js)
        ──► key-parameter spec ──► candidate recall (Mouser Search API)
        ──► per-candidate verification ──► graded shortlist
```

The whole app — UI and API — is a single Cloudflare Worker (`src/worker.js`). See [docs/architecture.md](docs/architecture.md) for the pipeline, routes, and grading rules, and [docs/categories.md](docs/categories.md) for the category field tables.

## Quick start

Prerequisites: a Cloudflare account, a [Mouser Search API](https://www.mouser.com/api-search/) key, and a second Worker (or equivalent proxy) that serves Mouser product lookups.

1. Create a Worker and paste `src/worker.js`, or deploy it through the Cloudflare API.
2. Configure the bindings the code expects:
   - `AI` — Workers AI binding (parameter extraction and key-parameter generation)
   - `MOUSER` — service binding to the Mouser product-lookup Worker
   - `MOUSER_SEARCH_KEY` — secret, your Mouser Search API key (candidate recall)
   - `DOCLING_URL` — optional; leave empty to use the default document-conversion endpoint
   - `DIGIKEY_CLIENT_ID` / `DIGIKEY_CLIENT_SECRET` — encrypted Worker secrets for the DigiKey Product Information API; never commit their values
3. Open the Worker URL, type an MPN (try `IRLZ44N` or `IRF540NPBF`), and click **Analyze**.

## Project layout

```
src/worker.js        the entire application: UI + API routes, single file
docs/                architecture, category reference and DigiKey validation record
data/demo_data.json  source data for the 8 preset demo parts
eval/                extraction evaluation: golden set, harness, reports
CHANGELOG.md         what changed in each version
```

## Evaluation

The extraction layer is measured, not just demoed. `eval/` holds a golden
set of 14 real datasheets whose deciding parameters were hand-verified from
the datasheet text, a harness that runs the production `/api/extract`
endpoint against them, and the scored reports. First run (2026-12-05):
**28/32 fields correct (87.5%)**, field recall 93.8%, with a written error
analysis of every miss — see [eval/REPORT.md](eval/REPORT.md).

## Known limitations

- A part whose Mouser record carries **no datasheet URL** stops at the parameters step — there is nothing trustworthy to extract from. This is a data-availability limit of the distributor API, not a parser limit.
- Extraction values can vary slightly between parse paths on multi-variant datasheets (e.g. a series-wide temperature row instead of the exact ordering-code row).
- The live pipeline uses the Workers AI free allocation (10,000 neurons/day); the preset demo parts are unaffected.
- Candidate recall reads the first 50 keyword results; same-value parts ranked beyond that are not recalled yet.
- DigiKey grading is screening, not approval. A known package pin-count mislabel (`SIL3400A-TP`) and Alt-same calibration issues are recorded in [docs/digikey-validation.md](docs/digikey-validation.md).

## License

Distributed under the MIT License. See [LICENSE](LICENSE) for more information.
