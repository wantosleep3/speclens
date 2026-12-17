# DigiKey main-flow validation

Date: 2026-12-17

## Why this version exists

The original datasheet-evidence flow can consume the Cloudflare Workers AI
free allocation quickly. On 2026-12-16, roughly 25 complete analyses plus
manual trials exhausted the 10,000-neuron daily free allocation. That made
the live demo fragile: a full-chain self-test could consume the quota needed
for the demo itself.

The DigiKey flow was therefore tested as the low-cost main flow. It uses
DigiKey structured parameters first and does not call Workers AI. The older
Mouser/datasheet flow remains on the page as the evidence flow, so this
backup intentionally contains two search boxes.

## What was tested

### Candidate-recall experiment

Twelve fixed queries were used: four LDOs, four MOSFETs and four op-amps.
Each query had one predeclared acceptable candidate and one tempting trap.

| Version | Identity | Exact Recall@8 | Dangerous trap label | DigiKey searches | Time |
|---|---:|---:|---:|---:|---:|
| Original DigiKey edition | 12/12 | 0/12 | 0/12 | not recorded | not recorded |
| Leaf-category recall v1 | 12/12 | 3/12 | 0/12 | 111 | about 350 s |
| Dedupe/diversity v2 | 12/12 | 1/12 | 0/12 | 58 | about 25 s |
| Hard-gate/selection v3 | 12/12 | 2/12 | 0/12 | 58 | about 40 s |

Exact Recall@8 only counts the single predeclared candidate. It does not
credit other plausible same-family alternatives, so it understates candidate
relevance. It also did **not** reach the original 10/12 pass line. This
repository must not claim that the grading layer is fully validated.

### Main-flow page check

After promoting DigiKey to the top of the page:

- 12 sample MPNs returned HTTP 200 from `/api/digikey-analyze`.
- Each returned 8 candidates.
- Original-part parameter counts were 14–18.
- Candidate parameter counts were at least 14.
- 10 identities were exact; `IRLZ44N` and `IRFZ44N` were explicit suffix
  variants.
- `NOT-A-REAL-MPN-XYZ123` returned HTTP 404 with `identity: not-found`.
- A real browser run for `LM1117MPX-3.3/NOPB` showed 17 parameter rows,
  8 candidates, a difference table (`Same 14 · Different 2 · Unknown 1`),
  candidate switching, a customer-reply textarea and a copy button.

## Known defects not yet fixed

- `Alt-same/upgraded` is too permissive: 51 of 96 audited candidates in
  the v3 experiment received that label.
- `SIL3400A-TP` is a known dangerous mislabel. `AO3400A` is a 3-pin
  SOT-23 part, while `SIL3400A-TP` is SOT-23-6L (6 pins). Package
  normalization erased the pin count and the candidate was labelled
  `Alt-same/upgraded` with `packageDifferent=false`.
- Score and grade are not yet calibrated well enough to present as a
  probability or approval.
- Pinout, footprint, thermal behaviour, stability, layout and datasheet
  test conditions are not proven by distributor structured parameters.
- DigiKey datasheet fallback, Mouser datasheet fallback and parameter
  conflict marking are not implemented in the DigiKey main flow yet.
- Mobile layout, clipboard write success and browser-click coverage for all
  12 samples were not verified in this backup.

## Decision recorded

The DigiKey flow passed the practical screening test: identity matching,
structured parameters, same-family candidate recall, difference display and
reply generation work without Workers AI quota. It did not pass the stricter
grading-validation bar. The next engineering step is package pin-count hard
gates plus tighter `Alt-same/upgraded` rules, followed by the same
12-query retest and an Alt-same precision audit.
