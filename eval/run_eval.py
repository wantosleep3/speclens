#!/usr/bin/env python3
"""SpecLens extraction evaluation harness.

Runs the live SpecLens /api/extract endpoint against a golden set of real
datasheets (golden.json) whose key parameters were hand-verified from the
datasheet text, and scores field-level accuracy.

Usage:
    python3 run_eval.py [--golden golden.json] [--out results/]

Input PDFs are read from the paths in golden.json (pdf_file), converted
with pdftotext (-layout, page-split on form feeds), truncated exactly the
way the product truncates (<= 9000 chars/page, <= 42000 chars total), and
sent to the production endpoint. Verdicts per field:
    correct  representative value within 5% of golden, or inside the
             golden min-max range (with 5% slack)
    close    within 15%
    wrong    anything else
    missing  field absent, or present with all values null
The representative value follows the product's own convention:
typ -> max -> min.
"""
import argparse, json, os, subprocess, sys, urllib.request

API = "https://datasheet-intelligence.buwygfimb.workers.dev/api/extract"
UA = {"User-Agent": "Mozilla/5.0", "Content-Type": "application/json"}

# unit string -> (dimension, factor to SI base)
UNITS = {
    "v": ("volt", 1.0), "volt": ("volt", 1.0), "volts": ("volt", 1.0),
    "mv": ("volt", 1e-3), "µv": ("volt", 1e-6), "uv": ("volt", 1e-6),
    "a": ("amp", 1.0), "amp": ("amp", 1.0), "amps": ("amp", 1.0),
    "ma": ("amp", 1e-3), "µa": ("amp", 1e-6), "ua": ("amp", 1e-6),
    "ω": ("ohm", 1.0), "ohm": ("ohm", 1.0), "ohms": ("ohm", 1.0),
    "mω": ("ohm", 1e-3), "mohm": ("ohm", 1e-3), "mohms": ("ohm", 1e-3),
    "kω": ("ohm", 1e3), "kohm": ("ohm", 1e3),
    "hz": ("hertz", 1.0), "khz": ("hertz", 1e3), "mhz": ("hertz", 1e6),
    "pf": ("farad", 1e-12), "nf": ("farad", 1e-9), "µf": ("farad", 1e-6), "uf": ("farad", 1e-6),
    "µh": ("henry", 1e-6), "uh": ("henry", 1e-6), "nh": ("henry", 1e-9), "mh": ("henry", 1e-3), "h": ("henry", 1.0),
    "w": ("watt", 1.0), "watt": ("watt", 1.0), "watts": ("watt", 1.0), "mw": ("watt", 1e-3),
    "k": ("kelvin", 1.0), "ppm": ("ppm", 1.0), "%": ("pct", 1.0),
    "nc": ("coulomb", 1e-9), "pc": ("coulomb", 1e-12),
    "db": ("db", 1.0), "°c": ("celsius", 1.0), "v/µs": ("slew", 1.0),
    "nv/√hz": ("noise", 1.0), "mcd": ("mcd", 1.0), "nm": ("nm", 1.0), "°": ("deg", 1.0),
}

def to_base(value, unit):
    if value is None or unit is None:
        return None
    u = str(unit).strip().lower().replace(" ", "")
    if u in ("mω", "mohm", "mohms"):
        pass  # handled below via explicit keys
    key = u
    if key not in UNITS:
        # tolerate variants like "mΩ" mangled by encodings
        for cand in UNITS:
            if cand.lower() == key:
                key = cand
                break
    if key not in UNITS:
        return None
    dim, f = UNITS[key]
    return (dim, value * f)

def rep(entry):
    """Representative value: typ -> max -> min."""
    if not entry:
        return None
    for k in ("typ", "max", "min"):
        if entry.get(k) is not None:
            return entry[k]
    return None

def convert(entry, golden_unit):
    """Convert an extract/golden entry {min,typ,max,unit} to golden-unit values."""
    if not entry:
        return None
    unit = entry.get("unit") or golden_unit
    out = {}
    for k in ("min", "typ", "max"):
        v = entry.get(k)
        if v is None:
            out[k] = None
            continue
        b = to_base(v, unit)
        g = to_base(1.0, golden_unit)
        if b is None or g is None or b[0] != g[0]:
            return None
        out[k] = b[1] / g[1]
    return out

def verdict(golden, extracted):
    """golden/extracted: converted entries in the same unit, or None."""
    if extracted is None or all(extracted.get(k) is None for k in ("min", "typ", "max")):
        return "missing", None
    gv, ev = rep(golden), rep(extracted)
    if gv is None or ev is None:
        return "missing", None
    # range containment first (golden min-max known)
    if golden.get("min") is not None and golden.get("max") is not None:
        lo, hi = golden["min"] * 0.95, golden["max"] * 1.05
        if lo <= ev <= hi:
            return "correct", 0.0
    if gv == 0:
        return ("correct" if ev == 0 else "wrong"), None
    rel = abs(ev - gv) / abs(gv)
    if rel <= 0.05:
        return "correct", rel
    if rel <= 0.15:
        return "close", rel
    return "wrong", rel

PROXY = "https://datasheet-intelligence.buwygfimb.workers.dev/api/pdf?url="

def pages_of(pdf_path, txt_path, datasheet_url=None):
    if not os.path.exists(pdf_path):
        if not datasheet_url:
            raise FileNotFoundError(pdf_path)
        import urllib.parse
        proxy = PROXY + urllib.parse.quote(datasheet_url, safe="")
        subprocess.run(["curl", "-sL", "--max-time", "120", "-A", "Mozilla/5.0",
                        proxy, "-o", pdf_path], check=True)
    if not os.path.exists(txt_path):
        subprocess.run(["pdftotext", "-layout", pdf_path, txt_path], check=True)
    text = open(txt_path, encoding="utf-8", errors="replace").read()
    pages, total = [], 0
    for i, p in enumerate(text.split("\f")):
        p = p.strip()
        if not p:
            continue
        p = p[:9000]
        if total + len(p) > 42000:
            break
        total += len(p)
        pages.append({"page": i + 1, "text": p})
    return pages

def run_extract(category, pages, select_for):
    body = json.dumps({"category": category, "pages": pages,
                       "parser": "pdftotext-eval", "selectFor": select_for}).encode()
    req = urllib.request.Request(API, data=body, headers=UA, method="POST")
    with urllib.request.urlopen(req, timeout=240) as r:
        return json.loads(r.read())

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--golden", default=os.path.join(os.path.dirname(__file__), "golden.json"))
    ap.add_argument("--out", default=os.path.join(os.path.dirname(__file__), "results"))
    args = ap.parse_args()
    base = os.path.dirname(os.path.abspath(args.golden))
    golden = json.load(open(args.golden))
    os.makedirs(args.out, exist_ok=True)

    report = {"golden_version": golden.get("version"), "parts": [],
              "totals": {"fields": 0, "correct": 0, "close": 0, "wrong": 0, "missing": 0}}
    for part in golden["parts"]:
        entry = {"mpn": part["mpn"], "category": part["category"], "fields": {}}
        if part.get("blocked"):
            entry["blocked"] = part["blocked"]
            report["parts"].append(entry)
            print(f"SKIP  {part['mpn']} (blocked)")
            continue
        pdf = os.path.join(base, part["pdf_file"])
        pages = pages_of(pdf, pdf.replace(".pdf", ".txt"), part.get("datasheet"))
        try:
            resp = run_extract(part["category"], pages, part.get("select_for") or part["mpn"])
        except Exception as e:
            entry["error"] = str(e)
            report["parts"].append(entry)
            print(f"ERROR {part['mpn']}: {e}")
            continue
        got = {r["parameter_key"]: r for r in resp.get("results", [])}
        for key, g in part["fields"].items():
            gc = convert({**g, "unit": g["unit"]}, g["unit"])
            ec = convert(got.get(key), g["unit"]) if key in got else None
            v, rel = verdict(gc, ec)
            entry["fields"][key] = {"golden": g, "extracted": got.get(key), "verdict": v,
                                    "rel_err": rel}
            report["totals"]["fields"] += 1
            report["totals"][v] += 1
            print(f"{v.upper():7s} {part['mpn']:22s} {key:8s} golden={rep(gc)} extracted={rep(ec) if ec else None} ({g['unit']})")
        report["parts"].append(entry)

    t = report["totals"]
    t["accuracy"] = round(t["correct"] / t["fields"], 4) if t["fields"] else None
    t["recall"] = round((t["fields"] - t["missing"]) / t["fields"], 4) if t["fields"] else None
    out_path = os.path.join(args.out, "latest.json")
    json.dump(report, open(out_path, "w"), indent=1, ensure_ascii=False)
    print("\n== summary ==")
    print(json.dumps(t, indent=1))
    print("written:", out_path)

if __name__ == "__main__":
    main()
