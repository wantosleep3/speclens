# SpecLens extraction evaluation — report

**Run date:** 2026-12-05 · **Endpoint under test:** production `POST /api/extract` · **Golden set:** v1.0.0 (`golden.json`) · **Harness:** `run_eval.py`

## Headline results

| Metric | Value |
|---|---|
| Parts scored | 13 (+1 blocked, see below) |
| Fields scored | 32 |
| Correct | **28 (87.5%)** |
| Wrong value | 2 |
| Missing / empty | 2 |
| Field recall (a value was returned) | 93.8% |
| Parts with every field correct | 10 / 13 |

Scoring: each part's deciding required parameters were hand-verified from the
manufacturer datasheet text before the run (the `verified` note in
`golden.json` quotes the source line). A field is *correct* when the extracted
representative value (typ → max → min, the product's own convention) is within
5% of the golden value, or falls inside the golden min–max range. Extraction
input is `pdftotext` page text of the real datasheet, truncated exactly the
way the product truncates (≤ 9,000 chars/page, ≤ 42,000 chars total).

## Per-part results

| Part | Category | Fields | Result |
|---|---|---|---|
| IRF540NPBF | MOSFET | 4 | 4 correct |
| IRLZ44NPBF | MOSFET | 4 | 4 correct |
| LD1117S33CTR | LDO | 3 | 2 correct, 1 wrong |
| LM1117MPX-3.3/NOPB | LDO | 3 | 3 correct |
| AD8606ARMZ | Op-amp | 2 | 2 correct |
| 1N4148W-7-F | Diode | 2 | 2 correct |
| 2N3904 | BJT | 2 | 2 correct |
| SRN3015-100M | Inductor | 2 | 2 correct |
| RC0603FR-0710KL | Resistor | 2 | 0 correct, 1 wrong, 1 missing |
| ABM3-16.000MHZ-D2Y-T | Crystal | 2 | 2 correct |
| LTST-C190KGKT | LED | 2 | 2 correct |
| SMAJ5.0A | TVS | 2 | 2 correct |
| NCP18XH103F03RB | Thermistor | 2 | 1 correct, 1 missing |
| BLM18AG601SN1D | Ferrite | — | **Blocked** (not scored) |

Full raw output: `results/2026-12-05.json`.

## Error analysis — the 4 misses

1. **LD1117S33CTR · Output Current — wrong (950 mA vs 800 mA).**
   Value-selection convention failure on a rating row. ST's electrical table
   lists "Output current" as min 800 / typ 950 / max 1300 mA; the guaranteed
   continuous rating a replacement decision needs is the **minimum** (800 mA,
   also the datasheet's headline figure). The extractor copied the row
   faithfully and the typ-first convention picked 950 mA. Lesson: for
   capability ratings, the guaranteed bound — not the typical — is the
   decision value.
2. **RC0603FR-0710KL · Resistance — wrong (10 Ω vs 10 kΩ).**
   Series-datasheet trap: the model read the series resistance *range* text
   instead of decoding this part's 10K value from the ordering-code figure.
   (The product's browser parse path decoded it correctly in an earlier
   end-to-end test; the API text path did not in this run — run-to-run and
   path-to-path variance is real and is itself a finding.)
3. **RC0603FR-0710KL · Power Rating — missing.**
   The model found the right evidence ("1/10 W") but emitted no numeric
   value: fractional ratings are not normalised to decimals. A deterministic
   post-processing step (fraction → decimal) would close this class.
4. **NCP18XH103F03RB · B-Value — missing.**
   Coded-specification failure: the B-constant is not printed next to the
   part; it sits behind the "XH" temperature-characteristics code table
   (3350–3399 K). The model returned the field with evidence but no values.

## Blind spots and limits of this evaluation

- **Ferrite bead BLM18AG601SN1D is unscorable through the product pipeline:**
  its Mouser datasheet URL contains a `#`, and the PDF proxy returns an
  upstream 403 for it. It stays in the golden set as a tracked blind spot.
- This run scores the **extraction layer** (model + key mapping + salvage
  parsing) given clean `pdftotext` input. The product's other parse paths
  (Workers AI toMarkdown, Docling, PDF.js) have their own variance and are
  not scored here.
- **One run per part.** LLM extraction is stochastic; a variance estimate
  needs repeated runs (planned: 3 runs/part, report mean ± spread).
- The scorer's unit table is case-insensitive, so mΩ/MΩ are not
  distinguished. No golden field in v1.0.0 depends on that distinction.
- During scoring, one verdict was initially misjudged by the *harness*
  (SMAJ5.0A breakdown voltage: the extractor returned unit "Volts", missing
  from the alias table). The alias table was fixed and all verdicts were
  recomputed offline from the stored raw output; the extraction itself was
  correct. Harness bugs and model bugs are reported separately for a reason.

## Reproduce

```bash
cd eval
python3 run_eval.py        # downloads missing PDFs via the SpecLens proxy,
                           # extracts, scores, writes results/latest.json
```

Requires `pdftotext` (poppler) and network access to the deployed Worker.
