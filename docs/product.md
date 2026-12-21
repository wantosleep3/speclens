# SpecLens — Product Document

**Component Replacement Copilot** · Live demo: https://datasheet-intelligence.buwygfimb.workers.dev/

## Overview

SpecLens is a single-search workbench that helps an engineer answer one
question quickly and defensibly: *"This part is unavailable, too expensive,
or end-of-life — what can replace it, and where is the evidence?"*

Enter one manufacturer part number (MPN). SpecLens identifies the part,
shows the parameter rules that matter, recalls same-family candidates,
grades each candidate, compares parameters side by side, and — only after
the user confirms a selection — drafts a customer reply.

SpecLens is a screening tool, not an approval tool. Final replacement
decisions still require datasheet confirmation of pinout, footprint, and
test conditions.

## Problem

Replacement work at a distributor is repetitive and evidence-heavy:

- The same judgment is repeated for every inquiry: identify the part,
  decide which parameters are non-negotiable, find candidates, compare,
  explain differences to the customer.
- Distributor parameter tables are normalized and incomplete: test
  conditions are often embedded in values (for example `120 Ohms @ 100 MHz`)
  or missing, and pinout is not part of structured parameters.
- A wrong "same spec" label is worse than no label: a 6-pin package
  presented as a direct replacement for a 3-pin part creates returns,
  rework, and lost trust.
- Parsing a datasheet with AI for every query is slow and quota-bound;
  the free Workers AI allocation (10,000 neurons/day) was exhausted by
  roughly 25 full-chain analyses in one testing day.

## Users

- **FAE / technical support engineers** answering replacement inquiries.
- **Buyers and sourcing staff** who need a shortlist with price context.
- **Reviewers of this portfolio project** evaluating product judgment:
  what is automated, what is deliberately left to the engineer, and what
  evidence supports each claim.

## Workflow

1. **Search** — type any MPN, or pick a typical part from the
   category-grouped preset dropdown (about 47 MPNs, 12 categories).
   A clear button resets the input; recent searches are kept in a
   collapsible history panel.
2. **Identify** — exact MPN match preferred; suffix variants are
   labelled as such; unknown MPNs return an explicit not-found state
   instead of a fuzzy first result.
3. **Rules** — core and secondary parameter rules are shown with
   direction (must equal / not lower / not higher / near original),
   the original value, and the allowed range.
4. **Candidates** — same-family candidates are recalled, deduplicated
   by base part, graded, and priced. Sort by Match score,
   Price: low to high, or Best value (match score per dollar).
5. **Compare** — check up to 3 candidates; the comparison table shows
   original vs. candidates with colour coding: better (dark green),
   same (light green), different (light yellow), worse (light red),
   unknown (grey).
6. **Reply** — after confirming a selection, generate an editable
   English customer reply with a fixed disclaimer, then copy it.

## Features

- Single MPN search box with category preset dropdown and clear button.
- Staged progress for search and AI reply generation.
- Parameter rules panel (core expanded, secondary collapsed).
- Adjustable rules (see below) with Apply / Reset.
- Five-tier grading with score, core pass/fail/unknown counts,
  matched-parameter count, package warnings, and reasons.
- Unit-price pills and price-aware sorting.
- Side-by-side comparison for up to 3 checked candidates.
- Icon-only copy-MPN on candidate cards; large reply editor with copy.
- Search history (browser localStorage), collapsible.
- English UI labels throughout; brand shown on cards and headers.

## Grading model

| Tier | Meaning |
|---|---|
| **Direct replacement** | Core parameters pass, package matches |
| **Upgraded** | Core parameters pass and at least one is better |
| **Package alternative** | Electrically acceptable, different package — footprint/pinout must be re-checked |
| **Similar** | Something is worse, missing, unknown, or too few parameters match |
| **Not a replacement** | Fails a hard gate (function, polarity, channel count, output voltage, logic-level threshold, etc.) |

Grading principles:

- Hard gates veto before scoring; a cheap or high-scoring part that
  fails a hard gate is never promoted.
- Different package caps the grade at Package alternative; exact
  package is preferred in ranking. Known aliases (for example
  SOT-223-4 / SOT-223, TO-220-3 / TO-220) are normalized, but pin-count
  suffixes are never erased (SOT-23-6L is not SOT-23).
- Unknown parameters are shown as unknown, never counted as same.
- Matching fewer than one third of compared parameters caps the grade
  at Similar.
- The score is a ranking heuristic, not a probability of success.

## Parameter rules and adjustable controls

Preset rules exist for LDO regulators, MOSFETs, and op-amps, derived
from offline validation against labelled positive/trap pairs. Other
categories use inferred generic directions (for example impedance /
capacitance / resistance near original, current rating not lower,
DCR / ESR not higher, package must equal). AI-suggested rules for
unknown categories are designed to be labelled as such; in live
testing the fallback returned generic rules instead, which the UI
states honestly.

Direction is preset by engineering convention (current rating not
lower, DCR not higher, package must equal), but tolerance defaults
to ±0%: a near-original value is exact until the engineer personally
relaxes it. How much deviation a circuit accepts is an application
judgment, so the system never pre-relaxes a parameter — for example
a 2A current rating means >= 2A, not "1.8A is close enough", and a
120Ω ferrite bead means = 120Ω until the engineer sets ±10%.

Each core rule can be adjusted in the Control column: enable/disable,
direction, and tolerance. Changes are staged as *pending* and only
take effect on **Apply rules**, which re-grades the already-loaded
candidates in the browser — no new search, no extra API quota.
**Reset** restores the defaults from the search. User-adjusted rules
are marked, because relaxing a rule is an engineering decision that
should stay visible.

## Pricing display caveats

- Prices are DigiKey reference unit prices, shown as a simple pill
  (for example `$0.23`). Break quantity is available in the tooltip.
- Break quantities vary by packaging variant; a `$0.0159 @ 4000+`
  price is not directly comparable with `$0.14 @ 1+`.
- Price never overrides grading: sorting keeps grade tiers primary,
  so a cheap Not-a-replacement part cannot float to the top.
- No stock, lead-time, or quotation promise is made.

## Customer reply and disclaimer

The reply is generated only after the user checks candidates and
confirms. It is built from comparison facts (grade, score, package,
key similarities/differences) and always carries the disclaimer that
the recommendation is for reference only and the customer must
validate in the actual circuit and datasheet before adopting. The
text is editable before copying. If AI generation fails, a
deterministic template with the same disclaimer is used.

## Data sources and priority

1. **DigiKey structured parameters** (Product Information API v4) —
   identity, parameters, candidate recall, pricing.
2. **DigiKey datasheet** — planned fallback when key parameters are
   missing.
3. **Mouser datasheet** — planned last-resort evidence fallback.

The priority exists to save AI quota: structured parameters first,
datasheet parsing only when needed. Structured parameters are a
screening layer; where values embed test conditions (`@` notation)
they are shown inline, and pinout/footprint confirmation remains a
datasheet step. Employer-internal parameter data is never used in
this public demo.

## Validation results

Fixed evaluation set: 12 queries (4 LDO, 4 MOSFET, 4 op-amp), each
with one predeclared acceptable candidate and one tempting trap,
labels fixed before scoring. Latest run (v1.2.0, 2026-12-18):

| Metric | Result |
|---|---|
| Identity match (exact or labelled suffix variant) | 12/12 |
| Candidates returned | 8 per query (96 total) |
| Dangerous trap labels (Direct/Upgraded) | 0 |
| Exact Recall@8 (single predeclared candidate) | 2/12 |
| Grade distribution | Direct 10 · Upgraded 11 · Package alternative 9 · Similar 60 · Not a replacement 6 |
| Candidates with unit price | 93/96 |
| Extraction golden set (datasheet layer, 2026-12-05) | 28/32 fields correct (87.5%) |

Exact Recall@8 counts only the single predeclared candidate and does
not credit other plausible same-family alternatives; even so, it has
**not** reached the original 10/12 validation line, and this document
does not claim the grading layer is fully validated. Earlier audits
found 51/96 candidates labelled Alt-same/upgraded, including one
dangerous package pin-count mislabel (`SIL3400A-TP`, SOT-23-6L, for
the 3-pin `AO3400A`); the current grading distributes those labels
across the five tiers above with package and match-ratio caps.

Browser paths verified: category dropdown under the search box,
clear and second search, sort switching, Control Apply/Reset changing
grades without a new search, history, price pills, comparison
headers, reply editor.

## Limitations and non-goals

- Not an approval: pinout, footprint, thermal behaviour, stability,
  layout, and datasheet test conditions are not proven by structured
  parameters.
- Candidate recall is same-family screening, not an exhaustive market
  search; exact Recall@8 is 2/12 against single predeclared candidates.
- Preset rules cover three categories deeply; other categories use
  generic inferred directions, and AI rule suggestion fell back to
  generic in live testing.
- Mobile layout and clipboard write success are not yet verified.
- No stock/price/lead-time commitments; no automatic customer sending;
  no use of employer-internal data; no real-ticket accuracy claims.

## Security and secrets handling

- All credentials are read from encrypted Worker environment secrets
  (`DIGIKEY_CLIENT_ID`, `DIGIKEY_CLIENT_SECRET`, `MOUSER_SEARCH_KEY`)
  and bindings (`AI`, `MOUSER`, `DOCLING_URL`). No key values are
  committed to this repository; a secret scan is part of every release
  (see [versioning.md](versioning.md)).
- The public demo exposes no credential inputs.

## Roadmap

- Expand preset rule tables beyond LDO/MOSFET/op-amp toward common
  categories, each validated before it is trusted.
- Multi-positive recall evaluation with expert-labelled acceptable sets,
  and an Alt-same/Direct precision audit.
- Datasheet fallback for missing key parameters and parameter-conflict
  marking (DigiKey datasheet, then Mouser datasheet).
- Mobile layout verification and clipboard verification.
- Optional paid Workers AI tier if live AI paths need more quota.
