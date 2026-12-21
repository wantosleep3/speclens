# Changelog

All notable changes to SpecLens are documented here.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.2.1] - 2026-12-21

Release notes: [docs/releases/v1.2.1.md](docs/releases/v1.2.1.md) · Product document: [docs/product.md](docs/product.md) · Versioning: [docs/versioning.md](docs/versioning.md)

### Changed

- Rule tolerance now defaults to ±0%. Direction is still preset by
  convention (not lower / not higher / must equal / near original),
  but no parameter is pre-relaxed: near-original means exact, a
  not-lower current rating no longer silently allows −10%, and the
  allowed-range column shows the strict bound. Relaxing a tolerance
  in the Control column is the engineer's own decision and stays
  marked user-adjusted after Apply rules. The rules panel states
  this in a hint line. Server-side core grading and client-side
  re-grading now use the same strict default (previously the server
  allowed a hidden ±10% / ±3% near band and the client pre-applied
  ±10% slack on Apply).

### Verified

- Rule-evaluation unit cases: 18/18 (near/at-least/at-most/equal at
  ±0% and at user-set ±10%, allowed-range text).
- Stability re-run, 33 live searches: the fixed 12-query set twice
  back to back returned identical top-8 sets, order, grades and
  scores in 12/12 cases; 8 extra categories (capacitor, diode, BJT,
  resistor, crystal, LED, TVS, inductor) all returned 8 candidates;
  one invalid MPN returned an explicit not-found. No errors or
  timeouts; mean latency about 5–6.5s per search.
- Fixed set after the change: identity 12/12, trap dangerous labels
  0/12 (no trap entered the top 8), exact Recall@8 still 2/12,
  grade distribution over 96 candidates Direct 10 · Upgraded 9 ·
  Package alternative 8 · Similar 63 · Not a replacement 6,
  unit-price coverage 93/96.
- Browser path on the live page: ferrite bead BLM18PG121SN1D shows
  all tolerances at ±0% with strict allowed ranges; relaxing the
  impedance row to ±10% and applying marks it user-adjusted;
  Reset restores ±0%.

### Known issues

- Calibration is uneven across category types: preset
  LDO/MOSFET/op-amp rules grade Direct in 10/96 candidates, generic
  inferred rules in 40/64 sampled candidates, so a Direct grade
  outside the preset categories rests on fewer core parameters.
- AI-suggested rules for unknown categories still fell back to
  generic inferred rules in all 8 extra-category samples.
- Relaxing a tolerance re-grades only the 8 loaded candidates; it
  does not widen recall, and the relaxation is not saved across
  page loads.
- Exact Recall@8 remains 2/12; mobile layout and clipboard write
  success are still unverified.

## [1.2.0] - 2026-12-18

Release notes: [docs/releases/v1.2.0.md](docs/releases/v1.2.0.md) · Product document: [docs/product.md](docs/product.md) · Versioning: [docs/versioning.md](docs/versioning.md)

### Changed

- Single-search workbench: the page now has one MPN search box on the
  DigiKey structured-parameter flow. The old second search box is gone
  from the UI (backend datasheet routes remain).
- Category preset dropdown: about 47 typical MPNs grouped by 12
  categories in a multi-column panel, with a clear (x) button.
- Unit prices from DigiKey shown as small price pills on candidate cards
  and comparison headers (reference prices; break quantity in tooltip).
- Staged progress for DigiKey search and AI reply generation.
- English labels throughout, brand on cards/headers, icon-only copy-MPN.
- Grade split: Direct replacement / Upgraded / Package alternative /
  Similar / Not a replacement.
- Sort toggle: Match score / Price: low to high / Best value.
- Adjustable parameter rules: Control column with enable/direction/
  tolerance, staged changes, Apply rules re-grades candidates client-side
  without a new search, Reset restores defaults.
- Collapsible search history (localStorage).

### Verified

- 12 fixed samples: 8 candidates each, trap dangerous labels 0,
  exact Recall@8 still 2/12.
- Grade distribution over 96 candidates: Direct 10, Upgraded 11,
  Package alternative 9, Similar 60, Not a replacement 6.
- 93/96 candidates returned a DigiKey unit price.
- Browser paths verified: category dropdown, clear, second search,
  sort switching, Control Apply/Reset re-grading, history, price pills.

### Known issues

- Exact Recall@8 (2/12) still has not reached the 10/12 validation line;
  grading is screening, not approval.
- AI-suggested rules for unknown categories fell back to generic rules in
  live testing; preset rules cover LDO/MOSFET/op-amp, other categories
  use inferred generic directions.
- Mobile layout and clipboard write success not yet verified.

## [1.1.0] - 2026-12-17

### Added

- DigiKey main flow at the top of the page: identity match, structured
  parameters, graded candidates, difference table and customer-reply draft.
- Fifteen DigiKey-verified MPN presets in the main-flow input.
- Validation record in `docs/digikey-validation.md`, including the Workers
  AI quota defect that motivated the DigiKey flow.

### Changed

- The Mouser/datasheet flow remains available below the DigiKey flow as the
  evidence flow. This version intentionally has two search boxes.
- Candidate recall now uses DigiKey leaf-category filtering, specification
  keyword recall, base-part deduplication, manufacturer limits, hard gates
  and parallel searches with token caching.

### Verified

- Twelve sample MPNs returned HTTP 200 with 8 candidates each; one invalid
  MPN returned 404 `not-found`.
- Browser path verified for `LM1117MPX-3.3/NOPB`: 17 parameters, 8
  candidates, difference table, candidate switching and reply UI.

### Known issues

- Exact Recall@8 was 2/12 against single predeclared candidates and did
  not reach the original 10/12 validation line.
- `SIL3400A-TP` is a known package pin-count mislabel; Alt-same precision
  still needs tightening and retesting.


### Added

- Extraction evaluation harness (`eval/`): a golden set of 14 real
  datasheets with hand-verified parameters, a scorer for the production
  `/api/extract` endpoint, and the first scored report — 28/32 fields
  correct (87.5%), field recall 93.8%, with error analysis of all 4 misses
  and the ferrite-bead blind spot (datasheet URL containing `#`) tracked
  explicitly.

## [1.0.0] - 2026-12-05

First version backed up to GitHub. This is the exact source of the live,
end-to-end-tested deployment.

### Added

- Six new categories, 8 → 14 total: crystals & oscillators, LEDs,
  TVS / ESD protection, ferrite beads, fuses, thermistors — field tables,
  category auto-detection, key-parameter floors, and recall gates for each.
- MPN-decoded recall gates: EIA 3-digit code decoding (impedance,
  resistance) for categories whose distributor descriptions carry no values;
  description-parsed gates for TVS working voltage, fuse current rating,
  LED dominant wavelength, and crystal frequency.
- Family-root fallbacks for letter-only prefixes (e.g. `LTST-…`) and
  numeric series (e.g. Littelfuse `0466…`).

### Verified

- One MPN self-tested per category (lookup → extraction → recall):
  required parameters missing = 0 in all 12 datasheet-backed categories,
  headline values correct (e.g. 2N3904 VCEO 40 V / IC 0.2 A, BLM18AG601
  600 Ω, ABM3 16 MHz). Demo regression: 8 preset parts, 29/29 grades.

### Known issues

- Thermistor B-value can return an empty row (value not filled by the model).
- Crystal temperature range may come from a series-wide datasheet row.
- Datasheet URLs containing `#` fail through the PDF proxy (upstream 403).

## [0.3.0] - 2026-12-05

### Added

- Four new categories (4 → 8): diodes, BJTs, resistors, inductors.
- Universal candidate recall for all categories (family-root keyword search
  with per-category gates), replacing probe lists that only covered demo parts.
- PDF fallback: when distributor attribute data is unusable, the parameters
  step falls back to full datasheet parsing — for the original part and for
  candidate verification.

### Fixed

- Malformed model JSON intermittently folding extraction results into a
  single garbage row: extraction now parses the model's raw text itself
  (strict parse, then a regex salvage pass) instead of trusting the
  gateway's tolerant `json_object` parsing.
- Category field table for capacitors was unreachable due to a missing
  closing brace in the op-amp entry; live capacitor extraction had silently
  never worked (the demo path masked it).

## [0.2.0] - 2026-12-03

### Added

- Preset demo mode: selectable parts with real, hand-verified datasheet
  parameters and pre-authored acceptance ranges; candidates are still real
  Mouser parts, graded live.
- AI-generated key-parameter specs with server-side validation and
  deterministic per-category floors.
- Deterministic grading engine (same / upgraded / similar / rejected) with
  package-match capping.

### Changed

- Repositioned from "datasheet parser" to a full-chain Component
  Replacement Copilot: MPN → extraction → key parameters → graded
  replacements → customer-ready reply.

## [0.1.0] - 2026-12-02

### Added

- Datasheet intelligence pipeline: Mouser identity match → PDF fetch
  (host allowlist) → Workers AI toMarkdown → community Docling →
  browser PDF.js, with a garble quality gate between stages.
- Parameter extraction with page-level evidence for MOSFET, LDO,
  op-amp and MLCC field tables.
- Legacy-PDF support (fonts without ToUnicode maps) via Docling with
  codepoint decoding.
