# Architecture

SpecLens is a single Cloudflare Worker (`src/worker.js`) that serves both
the web UI and the JSON API. There is no build step and no framework; the
frontend is one HTML document embedded in the Worker source.

## Two flows in this backup

The page intentionally contains two search boxes:

1. **DigiKey main flow** — low-cost screening with structured parameters,
   candidate grading, difference comparison and a customer-reply draft.
   It makes no Workers AI call.
2. **Datasheet evidence flow** — the original Mouser identity match,
   datasheet parsing and AI parameter extraction described below.

The split exists because repeated datasheet-flow analyses exhausted the
Workers AI free allocation during testing. See
[digikey-validation.md](digikey-validation.md) for measurements and known
grading defects.

## Datasheet evidence pipeline

1. **Identity match** — `POST /api/mouser` proxies a Mouser product lookup
   through a service binding (`MOUSER`). It returns the manufacturer,
   description, availability, product page and — when Mouser has one — the
   datasheet URL. A missing datasheet URL no longer fails the lookup; the
   product is returned with a `datasheetMissing` flag.
2. **Category detection** — the category is inferred from the product
   description text (`detectCategory`). The Mouser API's own category field
   is empty in practice, so detection is keyword-based, with ordering rules
   (e.g. TVS is checked before diodes, because "TVS Diodes" contains
   "Diode"; BJTs before MOSFETs, because both are transistors).
3. **Parsing** — the datasheet PDF is fetched through `GET /api/pdf`, a
   proxy with a strict host allowlist (SSRF guard). Text extraction runs
   through a three-stage chain:
   - Workers AI `toMarkdown` (`POST /api/tomarkdown`), with a garble gate:
     if control characters exceed 3% of the output, the stage returns 502
     and the chain degrades;
   - a Docling conversion service (`POST /api/docling`) — the only stage
     that can read legacy PDFs whose fonts lack ToUnicode maps;
   - browser-side PDF.js as the final fallback.
4. **Parameter extraction** — `POST /api/extract` sends page-chunked text
   (≤ 9,000 chars/page, ≤ 42,000 total) to Workers AI
   (`llama-3.3-70b-instruct`) against the category's field table. The model
   is *not* trusted to return clean JSON: the Worker parses the raw text
   itself — strict `JSON.parse` first, then a regex salvage pass that
   recovers individual fields from malformed output — and retries when no
   returned row can be mapped to a known field. Every parameter carries the
   datasheet page it came from, and the UI links each value back into the
   PDF at that page.
5. **Key-parameter spec** — `POST /api/keyparams` generates an acceptance
   spec for the part: up to 5 hard and 4 secondary parameters, each with a
   comparison direction (`equal` / `at_least` / `at_most`) and a tolerance.
   The server validates the spec and enforces deterministic per-category
   floors (e.g. an LDO spec must always include output voltage as a hard
   `equal`), so a degraded model answer cannot drop a safety-critical
   parameter.
6. **Candidate recall** — `POST /api/candidates` searches the Mouser
   Search API by part-family root (first 50 results) and filters with
   per-category gates. The Search API has **no parametric filtering** — its
   `ProductAttributes` contain only packaging data — so gates decode the
   deciding value from wherever it actually lives: the product description
   (voltage, capacitance, frequency…), the MPN itself (fixed-regulator and
   78xx codes, EIA 3-digit value codes, MLCC ordering codes), or both.
7. **Grading** — each candidate is verified through the same extraction
   chain and graded deterministically (`specGrade`): value selection is
   typ → max → min per parameter; a hard parameter out of tolerance means
   *Not a replacement*; a missing hard parameter caps the grade at
   *Alt-similar*; a different package caps at *Alt-similar*; equal-or-better
   everywhere with at least one improvement is *Alt-upgraded*.

## Demo mode

Eight parts (2 × MOSFET / LDO / op-amp / MLCC) ship with parameters and
acceptance specs baked in from real datasheets (`data/demo_data.json`).
They run the full UI flow without any AI calls, so the demo is immune to
the Workers AI free-tier daily quota. All other MPNs run the live pipeline.
Demo parts are exempt from keyword recall (their candidate sets are
curated); live-recalled extra candidates can still appear and be verified
individually.

## Configuration

| Binding / secret | Purpose |
|---|---|
| `AI` | Workers AI: extraction + key-parameter generation |
| `MOUSER` | Service binding to the Mouser product-lookup Worker |
| `MOUSER_SEARCH_KEY` | Mouser Search API key (candidate recall) |
| `DOCLING_URL` | Optional Docling endpoint override (empty = default) |
| `DIGIKEY_CLIENT_ID` | DigiKey API client ID, encrypted Worker secret |
| `DIGIKEY_CLIENT_SECRET` | DigiKey API client secret, encrypted Worker secret |

The shared lookup Worker behind `MOUSER` is infrastructure, not part of
this repository, and must not be modified by work on SpecLens.

## Security notes

- The PDF proxy only fetches an allowlist of datasheet hosts.
- HTTP 200 is never treated as proof of a valid PDF; content is checked
  before parsing, and 0 extracted parameters is never reported as
  "datasheet does not exist".
- No API keys are stored in this repository; Mouser and DigiKey credentials
  exist only as Worker secrets.
