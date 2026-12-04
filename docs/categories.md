# Supported categories

SpecLens supports 14 part categories for free-form MPN input. Each category
has a field table (the parameters extraction looks for), a set of
key-parameter floors (parameters a generated acceptance spec may never
drop), and a recall gate (how candidates from the Mouser Search API are
filtered before verification).

| Category | Required extracted fields | Recall gate |
|---|---|---|
| MOSFET | Drain–Source Voltage, Drain Current, On-Resistance | Description says MOSFET; polarity must not conflict when both sides state it |
| LDO regulator | Output Voltage, Output Current, Input Voltage | Same part family + decoded output voltage must match; description must say Regulator |
| Op-amp | Supply Voltage, Input Offset Voltage | Description says Amplifier / Op Amp |
| MLCC capacitor | Capacitance, Rated Voltage | Same nominal capacitance (description first, EIA code in the MPN as fallback); search term includes the value code |
| Diode | Reverse Voltage, Forward Current | Description keyword (diode / rectifier / zener / schottky) |
| BJT | Collector–Emitter Voltage, Collector Current | Description keyword (bipolar / BJT) |
| Resistor | Resistance, Power Rating | Same resistance parsed from descriptions (weak when descriptions omit values — grading after verification is the guard) |
| Inductor | Inductance, Rated Current | Same inductance parsed from descriptions |
| Crystal / oscillator | Frequency | Description keyword + same frequency parsed from descriptions |
| LED | Forward Voltage, Forward Current | Description keyword; dominant wavelength within ±15 nm when both sides state it |
| TVS / ESD | Working Voltage, Breakdown Voltage | Description keyword + same working voltage parsed from descriptions |
| Ferrite bead | Impedance, Rated Current | Same impedance: description first, EIA 3-digit code in the MPN as fallback (descriptions are often value-free) |
| Fuse | Current Rating, Voltage Rating | Description keyword + same current rating parsed from descriptions |
| Thermistor | Resistance at 25 °C, B-Value | Same R25: description first, EIA 3-digit code in the MPN as fallback |

Notes:

- Category detection runs on the distributor's description text; the
  upstream API's category field is empty in practice.
- A category the detector cannot place produces an explicit
  "not supported yet" message listing the supported types — never a silent
  wrong-category run.
- Gates are a funnel, not a verdict: anything a gate cannot parse is let
  through, and the per-candidate datasheet verification + deterministic
  grading decides the final tier.
