const MODEL="@cf/meta/llama-3.3-70b-instruct-fp8-fast";const P={"mosfet":{"label":"Single MOSFETs","fields":[["vds","Drain–Source Voltage","V",true],["vgs","Gate–Source Voltage","V",true],["vgs_th","Gate Threshold Voltage","V",true],["id","Continuous Drain Current","A",true],["rds_on","On-State Drain–Source Resistance","mΩ",true],["qg","Total Gate Charge","nC",false],["ciss","Input Capacitance","pF",false],["coss","Output Capacitance","pF",false],["crss","Reverse Transfer Capacitance","pF",false],["rth_ja","Thermal Resistance","°C/W",false]]},"ldo":{"label":"LDO Regulators","fields":[["vout","Output Voltage","V",true],["iout","Output Current","A",true],["vin","Input Voltage Range","V",true],["vdrop","Dropout Voltage","V",true],["iq","Quiescent Current","µA",false],["psrr","Power Supply Rejection Ratio","dB",false],["line_reg","Line Regulation","%/V",false],["load_reg","Load Regulation","%",false],["t_range","Operating Temperature Range","°C",true]]},"opamp":{"label":"Operational Amplifiers","fields":[["vcc","Supply Voltage Range","V",true],["gbw","Gain Bandwidth Product","MHz",true],["sr","Slew Rate","V/µs",true],["vos","Input Offset Voltage","mV",true],["ib","Input Bias Current","nA",false],["iout","Output Current","mA",false],["cmrr","Common-Mode Rejection Ratio","dB",false],["noise","Input Voltage Noise","nV/√Hz",false],["t_range","Operating Temperature Range","°C",true]]},"cap":{"label":"Ceramic Capacitors (MLCC)","fields":[["cap","Capacitance","µF",true],["vr","Rated Voltage","V",true],["tol","Capacitance Tolerance","%",false],["t_range","Operating Temperature Range","°C",true]]},"diode":{"label":"Diodes","fields":[["vr","Reverse Voltage","V",true],["if","Forward Current","A",true],["vf","Forward Voltage","V",false],["ifsm","Peak Forward Surge Current","A",false],["vz","Zener Voltage","V",false],["trr","Reverse Recovery Time","ns",false],["t_range","Operating Temperature Range","°C",false]]},"bjt":{"label":"Bipolar Transistors (BJT)","fields":[["vceo","Collector–Emitter Voltage","V",true],["ic","Collector Current","A",true],["hfe","DC Current Gain","",false],["pd","Power Dissipation","W",false],["ft","Transition Frequency","MHz",false],["t_range","Operating Temperature Range","°C",false]]},"resistor":{"label":"Resistors","fields":[["res","Resistance","Ω",true],["power","Power Rating","W",true],["tol","Resistance Tolerance","%",false],["tcr","Temperature Coefficient","ppm/°C",false],["vmax","Maximum Working Voltage","V",false],["t_range","Operating Temperature Range","°C",false]]},"inductor":{"label":"Inductors","fields":[["ind","Inductance","µH",true],["idc","Rated Current","A",true],["isat","Saturation Current","A",false],["dcr","DC Resistance","mΩ",false],["t_range","Operating Temperature Range","°C",false]]},"crystal":{"label":"Crystals & Oscillators","fields":[["freq","Frequency","MHz",true],["cl","Load Capacitance","pF",false],["tol","Frequency Tolerance","ppm",false],["stab","Frequency Stability","ppm",false],["esr","Equivalent Series Resistance","Ω",false],["t_range","Operating Temperature Range","°C",false]]},"led":{"label":"LEDs","fields":[["vf","Forward Voltage","V",true],["if","Forward Current","A",true],["iv","Luminous Intensity","mcd",false],["wl","Dominant Wavelength","nm",false],["angle","Viewing Angle","°",false],["t_range","Operating Temperature Range","°C",false]]},"tvs":{"label":"TVS & ESD Protection","fields":[["vrwm","Working Voltage","V",true],["vbr","Breakdown Voltage","V",true],["vc","Clamping Voltage","V",false],["ipp","Peak Pulse Current","A",false],["ppp","Peak Pulse Power","W",false],["t_range","Operating Temperature Range","°C",false]]},"ferrite":{"label":"Ferrite Beads","fields":[["z","Impedance","Ω",true],["idc","Rated Current","A",true],["dcr","DC Resistance","Ω",false],["t_range","Operating Temperature Range","°C",false]]},"fuse":{"label":"Fuses","fields":[["irat","Current Rating","A",true],["vrat","Voltage Rating","V",true],["ibreak","Interrupt Rating","A",false],["t_range","Operating Temperature Range","°C",false]]},"thermistor":{"label":"Thermistors","fields":[["r25","Resistance at 25°C","Ω",true],["bval","B-Value","K",true],["tol","Resistance Tolerance","%",false],["t_range","Operating Temperature Range","°C",false]]}};const APP="<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>SpecLens · Component Replacement Copilot</title><style>\n:root{color-scheme:light;--text:#1d1d1f;--muted:#6e6e73;--faint:#86868b;--line:#e5e5e7;--line2:#d2d2d7;--accent:#0066cc;--panel:#f5f5f7;--good:#1a7f37;--warn:#b25e09;--bad:#d70015}\n*{box-sizing:border-box}body{margin:0;background:#fff;color:var(--text);font:14px/1.55 -apple-system,BlinkMacSystemFont,\"SF Pro Text\",Inter,system-ui,sans-serif;-webkit-font-smoothing:antialiased}\nmain{max-width:1504px;margin:auto;padding:24px 32px 56px;width:100%}\nheader{display:flex;justify-content:space-between;align-items:baseline;padding-bottom:16px;border-bottom:1px solid var(--line)}\n.logo{font-size:15px;font-weight:700}.logo span{color:var(--accent)}\nheader small{color:var(--faint);font-size:12px}\n.layout{display:grid;grid-template-columns:272px minmax(0,1fr);gap:38px;margin-top:26px;align-items:start}\n.rail{position:sticky;top:24px}\n.rlab{font-size:10.5px;font-weight:700;letter-spacing:.09em;color:var(--faint);margin:0 0 8px}\n.rail select,.rail input{width:100%;border:1px solid var(--line2);border-radius:10px;padding:10px 12px;font:inherit;font-size:13.5px;background:#fff;color:var(--text);margin-bottom:9px}\n.rail select:focus,.rail input:focus{outline:2px solid var(--accent);outline-offset:0;border-color:transparent}\n.btn{width:100%;border:0;border-radius:980px;background:var(--accent);color:#fff;font-weight:600;padding:10px 18px;cursor:pointer;font:inherit;font-size:14px}\n.btn:disabled{opacity:.4;cursor:not-allowed}\n.rdiv{border-top:1px solid var(--line);margin:20px 0 14px}\n.grp{margin-bottom:12px}.grp i{display:block;font-style:normal;font-size:10.5px;color:var(--faint);margin-bottom:5px;letter-spacing:.05em}\n.chip{display:block;width:100%;text-align:left;border:0;background:var(--panel);color:var(--text);border-radius:10px;padding:8px 12px;font:inherit;font-size:13px;cursor:pointer;margin-bottom:5px}\n.chip:hover{background:#e8e8ed}.chip.on{background:#e8f0fe;color:var(--accent);font-weight:600}\n.statusline{font-size:12.5px;color:var(--muted);margin-top:16px;min-height:18px}\n.alert{background:#fff2f2;color:#a30011;border-radius:10px;padding:10px 12px;font-size:12.5px;margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere}\n.hidden{display:none!important}\n.steps{display:flex;gap:24px;flex-wrap:wrap;padding:12px 0 14px;border-bottom:1px solid var(--line);position:sticky;top:0;background:#fff;z-index:30}\n.st{display:flex;align-items:center;gap:7px;font-size:12.5px;color:var(--faint)}\n.st i{width:7px;height:7px;border-radius:50%;background:#d2d2d7;flex:none}\n.st.on{color:var(--text);font-weight:600}.st.on i{background:var(--accent)}\n.st.done{color:var(--muted)}.st.done i{background:var(--text)}\n.hint{color:var(--faint);font-size:13.5px;margin-top:34px}\n.section{margin-top:38px;scroll-margin-top:70px}\n.section:empty{display:none}\n.section::before{content:attr(data-title);display:block;font-size:11px;font-weight:700;letter-spacing:.09em;color:var(--faint);margin-bottom:12px}\n.product{display:flex;justify-content:space-between;gap:14px;align-items:flex-start}\n.product strong{font-size:20px;font-weight:700;letter-spacing:-.01em}\n.product p{margin:2px 0;font-size:13px;color:var(--muted)}\n.product .plinks{display:flex;gap:16px;flex:none;padding-top:5px}\n.product a{color:var(--accent);font-size:12.5px;text-decoration:none;white-space:nowrap}\n.statsline{font-size:12.5px;color:var(--muted);margin:0 0 6px}\n.keyline{font-size:13px;color:var(--muted);margin:0 0 4px;line-height:1.7}\n.keyline b{color:var(--text)}\n.keyline .kl{font-size:10.5px;font-weight:700;letter-spacing:.09em;color:var(--faint);margin-right:8px}\n.grouplabel{font-size:12px;font-weight:700;color:var(--text);margin:22px 0 2px}\n.candidate{padding:11px 0;border-bottom:1px solid var(--line)}\n.candidate h3{font-size:14px;margin:0 0 2px;font-weight:600}\n.candidate p{font-size:12.5px;color:var(--muted);margin:2px 0}\n.candidate a{color:var(--accent);text-decoration:none}\n.badge{font-size:11.5px;font-weight:600;color:var(--good);white-space:nowrap}\n.badge::before{content:\"●\";font-size:7.5px;vertical-align:2.5px;margin-right:5px}\n.badge.b{color:var(--warn)}.badge.c{color:var(--bad)}\n.note{font-size:12.5px;color:var(--muted);margin-top:8px}\n.tablewrap{overflow:auto}\ntable{width:100%;border-collapse:collapse;min-width:560px;font-size:12.5px}\nth{text-align:left;color:var(--faint);font-weight:600;font-size:11px;letter-spacing:.04em;padding:7px 10px 7px 0;border-bottom:1px solid var(--line2)}\ntd{padding:8px 10px 8px 0;border-bottom:1px solid var(--line);vertical-align:top}\n.src{color:var(--accent);text-decoration:none;font-weight:600;white-space:nowrap}\n.dot{font-size:8px;vertical-align:2px;margin-left:6px}\n.good{color:var(--good)}.warn{color:var(--warn)}\n.secondary,.verify-btn{background:#e8e8ed;border:0;color:var(--text);padding:6px 13px;font-size:12.5px;border-radius:980px;cursor:pointer;font:inherit}\n.secondary:hover,.verify-btn:hover{background:#dcdce1}\n.pre{white-space:pre-wrap;overflow-wrap:anywhere;background:var(--panel);border-radius:14px;padding:18px;font:12.5px/1.7 ui-monospace,SFMono-Regular,monospace}\n.modal{position:fixed;inset:0;background:rgba(0,0,0,.42);display:grid;place-items:center;z-index:50;padding:22px}\n.sheet{background:#fff;border-radius:16px;width:min(1020px,100%);height:min(88vh,900px);display:flex;flex-direction:column;overflow:hidden;box-shadow:0 24px 70px rgba(0,0,0,.3)}\n.sheet header{display:flex;justify-content:space-between;align-items:center;padding:13px 18px;border-bottom:1px solid var(--line)}\n.sheet header b{font-size:14px}.sheet header span{color:var(--muted);font-size:12.5px;margin-left:10px}\n.sheet iframe{flex:1;width:100%;border:0}\n.xbtn{border:0;background:var(--panel);width:30px;height:30px;border-radius:50%;font-size:15px;cursor:pointer;color:var(--text);flex:none}\n.st{cursor:pointer}.st:hover{color:var(--text)}#candAnchor{scroll-margin-top:70px}footer{margin-top:56px;padding-top:14px;border-top:1px solid var(--line);color:var(--faint);font-size:12px;text-align:center}\n.prog{margin:14px 0 4px}.prog .track{height:6px;background:var(--panel);border-radius:99px;overflow:hidden}.prog .fill{height:100%;width:0;background:var(--accent);border-radius:99px;transition:width .5s ease}.prog .fill.err{background:var(--bad)}.prog .fill.done{background:var(--good)}.prog .plabel{display:flex;justify-content:space-between;font-size:12px;color:var(--muted);margin-top:6px}.prog.hidden{display:none}\n@media(max-width:920px){.layout{grid-template-columns:1fr;gap:22px}.rail{position:static}main{padding:18px 16px 44px}.steps{gap:14px}}\n</style></head><body><main>\n<header><div class=\"logo\">Spec<span>Lens</span></div><small>Component Replacement Copilot</small></header>\n<section id=\"wb\" style=\"margin:26px 0 34px;padding:22px;border:1px solid var(--line);border-radius:14px;background:#fff\">\n<p class=\"rlab\">REPLACEMENT WORKBENCH · DIGIKEY STRUCTURED PARAMETERS</p>\n<h1 style=\"font-size:24px;line-height:1.25;margin:0 0 8px\">Find a replacement candidate, then check the differences.</h1>\n<p style=\"color:var(--muted);margin:0 0 16px\">One search: MPN → identity → core/secondary parameter rules → graded candidates → side-by-side comparison → confirmed customer reply. Screening only: pinout and datasheet conditions still need confirmation.</p>\n<div style=\"display:flex;gap:10px;flex-wrap:wrap;align-items:flex-start\">\n<div class=\"wbSearchWrap\" style=\"position:relative;flex:1;min-width:260px;z-index:70\"><input id=\"wbMpn\" style=\"width:100%;box-sizing:border-box;padding:11px 44px 11px 12px;margin-bottom:0\" autocomplete=\"off\" placeholder=\"Enter an MPN, e.g. LM1117MPX-3.3/NOPB\"><button id=\"wbClear\" class=\"wbClear\" style=\"position:absolute;right:7px;top:50%;transform:translateY(-50%);width:28px;height:28px;border-radius:50%;background:#3a3a3c;color:#fff;z-index:5\" title=\"Clear input\" aria-label=\"Clear input\">×</button><div id=\"wbDrop\" class=\"wbDrop hidden\" style=\"position:absolute;left:0;right:0;top:calc(100% + 6px);z-index:999;max-height:70vh;overflow:auto\"></div></div>\n<button id=\"wbBtn\" class=\"btn\" style=\"width:auto;padding:11px 20px\">Analyze</button>\n<button id=\"wbHistBtn\" class=\"secondary\" style=\"padding:11px 16px\">History ▾</button>\n</div>\n<div id=\"wbHist\" class=\"wbHist hidden\"></div>\n<div id=\"wbProg\" class=\"wbProg hidden\"><div class=\"track\"><div class=\"fill\" id=\"wbProgFill\"></div></div><div class=\"plabel\" id=\"wbProgLabel\"></div></div>\n<div id=\"wbOut\" style=\"margin-top:18px\"></div>\n</section>\n<style>\n.wbTable{border-collapse:collapse;width:100%;font-size:13px}.wbTable th,.wbTable td{border-bottom:1px solid var(--line);padding:7px 8px;text-align:left;vertical-align:top}.wbTable th{color:var(--muted);font-size:11px;text-transform:uppercase;letter-spacing:.06em}\n.wbChip{display:inline-block;padding:1px 8px;border:1px solid var(--line2);border-radius:999px;font-size:11px;white-space:nowrap}\n.wbGrid{display:grid;grid-template-columns:minmax(340px,430px) minmax(0,1fr);gap:20px;align-items:start}@media(max-width:900px){.wbGrid{grid-template-columns:1fr}}\n.wbCand{display:block;padding:11px 12px;margin:0 0 8px;border:1px solid var(--line);border-radius:10px;background:#fff;cursor:pointer}\ntd.same{background:#eef7ee}td.better{background:#dff2e2;font-weight:600}td.worse{background:#fde8e0}td.different{background:#fdf3e0}td.unknown{background:#f3f3f3;color:var(--muted)}\n.wbPill{display:inline-block;white-space:nowrap;padding:2px 10px;border-radius:999px;font-size:11.5px;font-weight:700;line-height:1.5}\n.wbPill.good{background:#dff2e2;color:#116329}.wbPill.warn{background:#fdeeda;color:#8a4b00}.wbPill.bad{background:#fde3e3;color:#a30011}\n.wbPkgWarn{display:inline-block;background:#fde3e3;color:#a30011;font-weight:700;border-radius:6px;padding:0 6px}\n.wbFail{color:var(--bad);font-weight:700}.wbUnknown{color:var(--warn);font-weight:700}\n.wbNote{color:var(--faint);font-size:11.5px;margin:8px 0 0}\n.wbTable{min-width:540px}th .wbSub{display:block;font-size:10.5px;font-weight:700;text-transform:none;letter-spacing:0;margin-top:2px}\n.wbSearchWrap{position:relative;flex:1;min-width:260px;z-index:70}.wbSearchWrap input{width:100%;padding:11px 44px 11px 12px;border:1px solid var(--line2);border-radius:10px;font:inherit;margin-bottom:0;box-sizing:border-box}\n.wbClear{position:absolute;right:7px;top:50%;transform:translateY(-50%);border:0;background:#3a3a3c;width:28px;height:28px;border-radius:50%;cursor:pointer;color:#fff;font-size:17px;font-weight:700;line-height:1;z-index:5;display:flex;align-items:center;justify-content:center;padding:0}.wbClear:hover{background:#000}\n.wbDrop{position:absolute;left:0;right:0;top:calc(100% + 6px);background:#fff;border:1px solid var(--line2);border-radius:12px;box-shadow:0 16px 44px rgba(0,0,0,.18);z-index:999;padding:14px;max-height:70vh;overflow:auto}\n.wbDropGrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:14px}\n.wbDrop h5{margin:0 0 6px;font-size:11px;text-transform:uppercase;letter-spacing:.07em;color:var(--faint)}\n.wbPreset{display:block;width:100%;text-align:left;border:0;background:var(--panel);border-radius:8px;padding:6px 9px;margin:0 0 5px;font:inherit;font-size:12.5px;cursor:pointer}\n.wbPreset:hover{background:#e8f0fe;color:var(--accent)}\n.wbPricePill{display:inline-block;background:#fef3c7;color:#92400e;border:1px solid #f59e0b;border-radius:999px;padding:1px 8px;font-size:12px;font-weight:800;white-space:nowrap;vertical-align:middle}.wbPriceNa{display:inline-block;background:var(--panel);color:var(--faint);border:1px solid var(--line2);border-radius:999px;padding:1px 8px;font-size:11.5px;font-weight:700;white-space:nowrap}.wbDropHead{font-size:13px;color:var(--muted);margin:0 0 12px}.wbRuleBar{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:10px 0 4px}.wbRuleBar button{border:1px solid var(--line2);background:#fff;border-radius:999px;padding:5px 14px;font:inherit;font-size:12.5px;font-weight:700;cursor:pointer}.wbRuleBar button#wbApplyRules{background:var(--accent);border-color:var(--accent);color:#fff}.wbRuleBar button#wbApplyRules.pending{box-shadow:0 0 0 3px rgba(245,158,11,.45)}.wbRuleBar button:disabled{opacity:.45;cursor:default;box-shadow:none}#wbRuleToast{font-size:12px;color:var(--muted)}tr.wbPending td{background:#fffbeb}tr.wbPending .wbCtl{outline:2px solid #f59e0b;outline-offset:2px;border-radius:8px}.wbPrice b{color:var(--text)}\n.wbCopyMpn{border:1px solid var(--line2);background:#fff;border-radius:6px;width:22px;height:22px;padding:0;font-size:12px;line-height:1;cursor:pointer;margin-left:6px;color:var(--muted);vertical-align:middle}\n.wbCopyMpn:hover{color:var(--accent);border-color:var(--accent)}\n.wbSort{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 10px}.wbSort button{border:1px solid var(--line2);background:#fff;border-radius:999px;padding:4px 12px;font:inherit;font-size:12px;cursor:pointer}\n.wbSort button.on{background:var(--accent);color:#fff;border-color:var(--accent)}\n.wbProg{margin:12px 0 2px}.wbProg .track{height:6px;background:var(--panel);border-radius:99px;overflow:hidden}.wbProg .fill{height:100%;width:0;background:var(--accent);border-radius:99px;transition:width .45s ease}.wbProg .plabel{font-size:12px;color:var(--muted);margin-top:5px}\n.wbHist{margin-top:10px}.wbHistItem{display:flex;justify-content:space-between;gap:10px;width:100%;text-align:left;border:0;background:var(--panel);border-radius:8px;padding:7px 10px;margin:0 0 5px;font:inherit;font-size:12.5px;cursor:pointer}\n.wbCtl{display:flex;gap:5px;align-items:center;flex-wrap:wrap}.wbCtl select{font:inherit;font-size:11.5px;border:1px solid var(--line2);border-radius:7px;padding:2px 4px;background:#fff}\n.wbAdj{color:var(--warn);font-weight:700;font-size:11px}\n</style>\n<script>\nlet wbData=null,wbChecked=new Set([0]);\nconst wbEsc=x=>String(x??\"\").replace(/[&<>\"']/g,c=>({\"&\":\"&amp;\",\"<\":\"&lt;\",\">\":\"&gt;\",'\"':\"&quot;\",\"'\":\"&#39;\"}[c]));\nconst wbColor=g=>(g===\"Direct replacement\"||g===\"Upgraded\")?\"var(--good)\":g===\"Not a replacement\"?\"var(--bad)\":\"var(--warn)\";\nconst wbPill=g=>(g===\"Direct replacement\"||g===\"Upgraded\")?\"good\":g===\"Not a replacement\"?\"bad\":\"warn\";\nconst wbShort=g=>g||\"\";\nconst wbDir={equal:\"must equal\",at_least:\"not lower\",at_most:\"not higher\",near:\"near original\"};\nlet wbSortMode=\"score\",wbAdjusted=false,wbRuleDefaults=null;\nconst wbPresets={\n \"LDO\":[\"LM1117MPX-3.3/NOPB\",\"TLV1117LV33DCYR\",\"LM7805CT\",\"AMS1117-3.3\",\"AP1117E33G-13\"],\n \"MOSFET\":[\"IRLZ44N\",\"IRFZ44N\",\"AO3400A\",\"2N7002\",\"IRF3205PBF\"],\n \"Op-amp\":[\"LM358DR\",\"MCP6002-I/SN\",\"TL072CDR\",\"OPA2134PA\",\"NE5532P\"],\n \"Capacitor\":[\"GRM21BC71E106KE01L\",\"GRM188R71C104KA01D\",\"CC0603KRX7R9BB104\",\"GRM21BR61E106MA73L\"],\n \"Ferrite bead\":[\"BLM18PG121SN1D\",\"BLM18AG102SN1D\",\"BLM21PG221SN1D\",\"MPZ1608S101ATA00\"],\n \"Diode\":[\"1N4148W-7-F\",\"SS34\",\"BZT52C5V1-7-F\",\"1N4007\"],\n \"BJT\":[\"MMBT3904LT1G\",\"2N3904\",\"BC847\",\"PN2222A\"],\n \"Resistor\":[\"RC0805FR-0710KL\",\"ERJ-6ENF1002V\",\"RC0603FR-0710KL\",\"CRCW080510K0FKEA\"],\n \"Crystal\":[\"ABM8-16.000MHZ-B2-T\",\"ABM3-8.000MHZ-D2Y-T\",\"ECS-160-20-4X-TR\"],\n \"LED\":[\"LTST-C190KGKT\",\"LTST-C170CKT\",\"SML-D12M8WT86\"],\n \"TVS / ESD\":[\"TPD2EUSB30ADR\",\"SMBJ5.0A\",\"PESD5V0S1BA\",\"SMAJ5.0A\"],\n \"Inductor\":[\"LQH32PN100MN0L\",\"SRN4018-100M\",\"7447776100\"]\n};\nconst wbPriceTxt=pr=>{if(!pr||pr.unitPrice==null)return \"<span class='wbPriceNa'>price n/a</span>\";const u=Number(pr.unitPrice);return \"<span class='wbPricePill' title='DigiKey reference price at break quantity \"+pr.breakQuantity+\"+'>$\"+u.toFixed(u<0.1?4:2)+\"</span>\"};\nfunction wbProgress(pct,label){const w=document.getElementById(\"wbProg\");w.classList.remove(\"hidden\");document.getElementById(\"wbProgFill\").style.width=pct+\"%\";document.getElementById(\"wbProgLabel\").textContent=label}\nfunction wbProgressDone(){const w=document.getElementById(\"wbProg\");document.getElementById(\"wbProgFill\").style.width=\"100%\";setTimeout(()=>w.classList.add(\"hidden\"),500)}\nfunction wbHistLoad(){try{return JSON.parse(localStorage.getItem(\"speclensHistory\")||\"[]\")}catch(e){return[]}}\nfunction wbHistSave(mpn,top){const h=wbHistLoad().filter(x=>x.mpn!==mpn);h.unshift({mpn,top:top||\"\",time:new Date().toISOString()});localStorage.setItem(\"speclensHistory\",JSON.stringify(h.slice(0,12)));wbHistRender()}\nfunction wbHistRender(){const el=document.getElementById(\"wbHist\"),h=wbHistLoad();\n el.innerHTML=h.length?h.map(x=>\"<button class='wbHistItem' data-mpn='\"+wbEsc(x.mpn)+\"'><span><b>\"+wbEsc(x.mpn)+\"</b>\"+(x.top?\" · top: \"+wbEsc(x.top):\"\")+\"</span><span style='color:var(--faint)'>\"+wbEsc(String(x.time).slice(0,16).replace(\"T\",\" \"))+\"</span></button>\").join(\"\")+\"<button class='secondary' id='wbHistClear'>Clear history</button>\":\"<p style='color:var(--muted);margin:0'>No history yet.</p>\";\n el.querySelectorAll(\".wbHistItem\").forEach(b=>b.onclick=()=>{document.getElementById(\"wbMpn\").value=b.dataset.mpn;el.classList.add(\"hidden\");document.getElementById(\"wbBtn\").click()});\n const c=document.getElementById(\"wbHistClear\");if(c)c.onclick=()=>{localStorage.removeItem(\"speclensHistory\");wbHistRender()};}\nfunction wbDropRender(){const el=document.getElementById(\"wbDrop\");\n el.innerHTML=\"<p class='wbDropHead'>Try a typical part to see the grading in action, or type any MPN and search.</p><div class='wbDropGrid'>\"+Object.entries(wbPresets).map(([g,items])=>\"<div><h5>\"+wbEsc(g)+\"</h5>\"+items.map(m=>\"<button class='wbPreset' data-mpn='\"+wbEsc(m)+\"'>\"+wbEsc(m)+\"</button>\").join(\"\")+\"</div>\").join(\"\")+\"</div>\";\n el.querySelectorAll(\".wbPreset\").forEach(b=>b.onclick=()=>{document.getElementById(\"wbMpn\").value=b.dataset.mpn;el.classList.add(\"hidden\");document.getElementById(\"wbBtn\").click()});}\nfunction wbNumOf(x){const m=String(x??\"\").replace(/,/g,\"\").match(/[-+]?\\d+(?:\\.\\d+)?/);return m?parseFloat(m[0]):null}\n\nfunction wbNormVal(x){return String(x??\"\").trim().toLowerCase().replace(/\\s+/g,\" \").replace(/ohms?/g,\"ohm\").replace(/ω/g,\"ohm\")}\nfunction wbNumsOf(x){return (String(x??\"\").replace(/,/g,\"\").match(/[-+]?\\d+(?:\\.\\d+)?/g)||[]).map(Number)}\nfunction wbTolOf(r){return (r.tolerancePct??(/output/i.test(r.parameter)?3:10))/100}\nfunction wbAllowedText(r){\n const v=r.original??\"—\", tol=Math.round(wbTolOf(r)*100);\n if(r.enabled===false)return \"rule off\";\n if(r.direction===\"equal\")return \"= \"+v;\n if(r.direction===\"at_least\")return \">= \"+v+(tol?\" (allow -\"+tol+\"%)\":\"\");\n if(r.direction===\"at_most\")return \"<= \"+v+(tol?\" (allow +\"+tol+\"%)\":\"\");\n return \"near \"+v+\" (±\"+tol+\"%)\";\n}\nfunction wbRuleEval(r,a,b){\n if(b===undefined||b===null||b===\"\"||b===\"-\")return \"unknown\";\n if(a===undefined||a===null||a===\"\")return \"unknown\";\n if(wbNormVal(a)===wbNormVal(b))return \"pass\";\n const an=wbNumsOf(a),bn=wbNumsOf(b),tol=wbTolOf(r);\n // Range values (e.g. temperature -55°C ~ 125°C): compare all numbers.\n if(an.length>1||bn.length>1){\n  if(an.length!==bn.length)return r.direction===\"equal\"?\"fail\":\"unknown\";\n  if(r.direction===\"equal\")return an.every((x,i)=>bn[i]===x)?\"pass\":\"fail\";\n  if(r.direction===\"near\")return an.every((x,i)=>Math.abs(bn[i]-x)<=Math.max(0.1,tol*Math.abs(x)))?\"pass\":\"fail\";\n  if(r.direction===\"at_least\")return bn[0]<=an[0]*(1+tol)&&bn[bn.length-1]>=an[an.length-1]*(1-tol)?\"pass\":\"fail\";\n  if(r.direction===\"at_most\")return bn[0]>=an[0]*(1-tol)&&bn[bn.length-1]<=an[an.length-1]*(1+tol)?\"pass\":\"fail\";\n }\n if(!an.length||!bn.length)return r.direction===\"equal\"?\"fail\":\"unknown\";\n const x=an[0],y=bn[0];\n if(r.direction===\"equal\")return y===x?\"pass\":\"fail\";\n if(r.direction===\"at_least\")return y>=x*(1-tol)?(y>x?\"better\":\"pass\"):\"fail\";\n if(r.direction===\"at_most\")return y<=x*(1+tol)?(y<x?\"better\":\"pass\"):\"fail\";\n return Math.abs(y-x)<=Math.max(0.1,tol*Math.abs(x))?\"pass\":\"fail\";\n}\nfunction wbRegrade(){\n if(!wbData)return;\n const orig=Object.fromEntries(wbData.parameters.map(p=>[p.name,p.value]));\n const rules=(wbData.rules.rules||[]).filter(r=>r.importance===\"core\"&&r.enabled!==false&&r.parameter!==\"Supplier Device Package\");\n const pkgRule=(wbData.rules.rules||[]).find(r=>r.parameter===\"Supplier Device Package\");\n const pkgEnabled=!pkgRule||pkgRule.enabled!==false;\n for(const c of wbData.candidates){\n  const cm=Object.fromEntries((c.parameters||[]).map(p=>[p.name,p.value]));\n  let pass=0,fail=0,unk=0,better=0;\n  for(const r of rules){\n   const a=orig[r.parameter]??r.original,b=cm[r.parameter];\n   const ev=wbRuleEval(r,a,b);\n   if(ev===\"pass\")pass++;else if(ev===\"better\"){pass++;better++}else if(ev===\"fail\")fail++;else unk++;\n  }\n  c.corePass=pass;c.coreFail=fail;c.coreUnknown=unk;c.coreBetter=better;\n  const hard=(c.hardReasons||[]).length;\n  const downNonPkg=(c.downReasons||[]).filter(x=>!x.startsWith(\"package differs\")).length;\n  const matchLow=c.total&&c.match/c.total<1/3;\n  c.grade=hard?\"Not a replacement\":(pkgEnabled&&c.packageDifferent&&!downNonPkg&&!fail)?\"Package alternative\":(downNonPkg||fail||unk||matchLow||(pkgEnabled&&c.packageDifferent))?\"Similar\":better>0?\"Upgraded\":\"Direct replacement\";\n  if(c._baseScore===undefined){c._baseScore=c.score;c._baseFail=fail;c._baseUnk=unk;c._baseBetter=better}\n  c.score=Math.max(0,Math.min(98,Math.round(c._baseScore-(fail-c._baseFail)*8-(unk-c._baseUnk)*3+(better-c._baseBetter)*2)));\n }\n}\nfunction wbSortedIdx(){\n const idx=wbData.candidates.map((c,i)=>i);\n const rank=g=>g===\"Direct replacement\"?0:g===\"Upgraded\"?1:g===\"Package alternative\"?2:g===\"Similar\"?3:4;\n if(wbSortMode===\"price\")idx.sort((a,b)=>rank(wbData.candidates[a].grade)-rank(wbData.candidates[b].grade)||((wbData.candidates[a].price?.unitPrice??1e9)-(wbData.candidates[b].price?.unitPrice??1e9)));\n else if(wbSortMode===\"value\")idx.sort((a,b)=>rank(wbData.candidates[a].grade)-rank(wbData.candidates[b].grade)||(((wbData.candidates[b].score/(wbData.candidates[b].price?.unitPrice||1e9))-(wbData.candidates[a].score/(wbData.candidates[a].price?.unitPrice||1e9)))));\n else idx.sort((a,b)=>rank(wbData.candidates[a].grade)-rank(wbData.candidates[b].grade)||wbData.candidates[b].score-wbData.candidates[a].score);\n return idx;\n}\nfunction wbCandidatesHtml(){\n return wbSortedIdx().map(i=>{const c=wbData.candidates[i];\n  return \"<label class='wbCand'><input type='checkbox' class='wbCheck' data-i='\"+i+\"'\"+(wbChecked.has(i)?\" checked\":\"\")+\"> <b>\"+wbEsc(c.mpn)+\"</b><button type='button' class='wbCopyMpn' data-mpn='\"+wbEsc(c.mpn)+\"' title='Copy MPN' aria-label='Copy MPN'>⧉</button> <span style='color:var(--muted)'>\"+wbEsc(c.manufacturer)+\"</span>\"+\n  \"<div style='margin-top:5px'><span class='wbPill \"+wbPill(c.grade)+\"'>\"+wbEsc(c.grade)+\"</span> <b>score \"+c.score+\"</b> \"+wbPriceTxt(c.price)+\"</div>\"+\n  \"<div style='color:var(--muted);font-size:12px;margin-top:4px'>Core pass \"+c.corePass+\" · <span class='\"+(c.coreFail?\"wbFail\":\"\")+\"'>fail \"+c.coreFail+\"</span> · <span class='\"+(c.coreUnknown?\"wbUnknown\":\"\")+\"'>unknown \"+c.coreUnknown+\"</span> · matched \"+c.match+\"/\"+c.total+(c.packageDifferent?\" · <span class='wbPkgWarn'>package differs: \"+wbEsc(c.package)+\"</span>\":\" · package \"+wbEsc(c.package))+\"</div>\"+\n  (c.reasons&&c.reasons.length?\"<div style='color:var(--muted);font-size:12px;margin-top:3px'>\"+wbEsc(c.reasons.join(\"; \"))+\"</div>\":\"\")+\n  (c.datasheet?\"<div style='font-size:12px;margin-top:3px'><a target='_blank' rel='noreferrer' href='\"+wbEsc(c.datasheet)+\"'>Datasheet ↗</a></div>\":\"\")+\"</label>\"}).join(\"\");\n}\nfunction wbBindCandidates(){\n document.querySelectorAll(\".wbCheck\").forEach(el=>el.onchange=()=>{\n  const i=+el.dataset.i;\n  if(el.checked){if(wbChecked.size>=3){el.checked=false;alert(\"Select at most 3 candidates.\");return}wbChecked.add(i)}else wbChecked.delete(i);\n  wbRenderCompare();\n });\n document.querySelectorAll(\".wbCopyMpn\").forEach(b=>b.onclick=async e=>{e.preventDefault();e.stopPropagation();\n  try{await navigator.clipboard.writeText(b.dataset.mpn);b.textContent=\"✓\"}catch(err){b.textContent=\"✕\"}\n  setTimeout(()=>b.textContent=\"⧉\",1600);});\n}\nfunction wbRenderCandidates(){const el=document.getElementById(\"wbCandList\");if(el){el.innerHTML=wbCandidatesHtml();wbBindCandidates()}}\n\nfunction wbRuleCtlState(){\n const st={};\n document.querySelectorAll(\".wbRuleOn\").forEach(el=>{(st[el.dataset.ri]=st[el.dataset.ri]||{}).enabled=el.checked});\n document.querySelectorAll(\".wbRuleDir\").forEach(el=>{(st[el.dataset.ri]=st[el.dataset.ri]||{}).direction=el.value});\n document.querySelectorAll(\".wbRuleTol\").forEach(el=>{(st[el.dataset.ri]=st[el.dataset.ri]||{}).tolerancePct=+el.value});\n return st;\n}\nfunction wbRulePending(){\n if(!wbData||!wbData.rules)return [];\n const st=wbRuleCtlState(),pend=[];\n (wbData.rules.rules||[]).forEach((r,ri)=>{const c=st[ri];if(!c)return;\n  const tol=r.tolerancePct??(/output/i.test(r.parameter)?3:10);\n  if(c.enabled!==(r.enabled!==false)||c.direction!==r.direction||c.tolerancePct!==tol)pend.push(ri)});\n return pend;\n}\nfunction wbRuleRefreshPending(){\n const pend=wbRulePending();\n document.querySelectorAll(\"tr[data-ri]\").forEach(tr=>tr.classList.toggle(\"wbPending\",pend.includes(+tr.dataset.ri)));\n const b=document.getElementById(\"wbApplyRules\");\n if(b){b.disabled=!pend.length;b.classList.toggle(\"pending\",!!pend.length);\n  b.textContent=pend.length?(\"Apply rules (\"+pend.length+\" pending)\"):\"Apply rules\"}\n const t=document.getElementById(\"wbRuleToast\");\n if(t&&pend.length)t.textContent=\"Changes pending — not applied yet.\";\n return pend;\n}\nfunction wbRerenderRules(toast){\n const w=document.getElementById(\"wbRulesWrap\");if(!w)return;\n w.innerHTML=wbRulesHtml();wbBindRules();\n const t=document.getElementById(\"wbRuleToast\");if(t&&toast)t.textContent=toast;\n wbRuleRefreshPending();\n}\nfunction wbBindRules(){\n document.querySelectorAll(\".wbRuleOn,.wbRuleDir,.wbRuleTol\").forEach(el=>el.onchange=wbRuleRefreshPending);\n const ap=document.getElementById(\"wbApplyRules\"),rs=document.getElementById(\"wbResetRules\");\n if(ap)ap.onclick=()=>{\n  const st=wbRuleCtlState();\n  (wbData.rules.rules||[]).forEach((r,ri)=>{const c=st[ri];if(!c)return;\n   r.enabled=c.enabled;r.direction=c.direction;r.tolerancePct=c.tolerancePct;\n   const d=wbRuleDefaults&&wbRuleDefaults[ri];\n   r.adjusted=d?(r.enabled!==d.enabled||r.direction!==d.direction||r.tolerancePct!==d.tolerancePct):true});\n  (wbData.rules.rules||[]).forEach(r=>r.allowed=wbAllowedText(r));wbAdjusted=(wbData.rules.rules||[]).some(r=>r.adjusted);\n  wbRegrade();wbRenderCandidates();wbRenderCompare();\n  wbRerenderRules(\"Rules applied — candidates re-graded, no new search.\");\n };\n if(rs)rs.onclick=()=>{\n  if(wbRuleDefaults)(wbData.rules.rules||[]).forEach((r,ri)=>{const d=wbRuleDefaults[ri];if(!d)return;\n   r.enabled=d.enabled;r.direction=d.direction;r.tolerancePct=d.tolerancePct;r.adjusted=false});\n  wbAdjusted=false;(wbData.rules.rules||[]).forEach(r=>r.allowed=wbAllowedText(r));\n  wbRegrade();wbRenderCandidates();wbRenderCompare();\n  wbRerenderRules(\"Rules reset — candidates re-graded, no new search.\");\n };\n wbRuleRefreshPending();\n}\nfunction wbRulesHtml(){\n const rs=wbData.rules||{source:\"generic\",rules:[]};\n const row=(r,ri)=>\"<tr data-ri='\"+ri+\"'><td><b>\"+wbEsc(r.parameter)+\"</b>\"+(r.adjusted?\" <span class='wbAdj'>user-adjusted</span>\":\"\")+\"</td><td>\"+wbEsc(r.original??\"—\")+\"</td><td><span class='wbChip'>\"+wbEsc(wbDir[r.direction]||r.direction)+\"</span></td><td>\"+wbEsc(wbAllowedText(r))+\"</td><td><span class='wbCtl'><label title='Enabled'><input type='checkbox' class='wbRuleOn' data-ri='\"+ri+\"'\"+(r.enabled===false?\"\":\" checked\")+\"></label><select class='wbRuleDir' data-ri='\"+ri+\"'>\"+[\"equal\",\"at_least\",\"at_most\",\"near\"].map(d=>\"<option value='\"+d+\"'\"+(r.direction===d?\" selected\":\"\")+\">\"+wbDir[d]+\"</option>\").join(\"\")+\"</select><select class='wbRuleTol' data-ri='\"+ri+\"' title='Tolerance'>\"+[0,3,5,10].map(t=>\"<option value='\"+t+\"'\"+((r.tolerancePct??(/output/i.test(r.parameter)?3:10))===t?\" selected\":\"\")+\">±\"+t+\"%</option>\").join(\"\")+\"</select></span></td></tr>\";\n const core=rs.rules.filter(r=>r.importance===\"core\"),sec=rs.rules.filter(r=>r.importance!==\"core\");\n let h=\"<h3 style='margin:20px 0 6px'>Parameter rules <span class='wbChip'>\"+wbEsc(rs.source)+\"</span></h3>\";\n if(rs.source===\"ai-suggested\")h+=\"<p style='color:var(--warn);margin:0 0 8px'>AI-suggested rules for this category — confirm before relying on the grading.</p>\";\n h+=\"<div style='overflow:auto'><table class='wbTable'><thead><tr><th>Core parameter</th><th>Original</th><th>Direction</th><th>Allowed range</th><th>Control</th></tr></thead><tbody>\"+core.map(r=>row(r,rs.rules.indexOf(r))).join(\"\")+\"</tbody></table></div>\"\n    +\"<div class='wbRuleBar'><button type='button' id='wbApplyRules' disabled>Apply rules</button><button type='button' id='wbResetRules'>Reset</button><span id='wbRuleToast' aria-live='polite'></span></div>\"+\"<p class='wbNote'>Values are DigiKey structured parameters; @ conditions are shown inline where provided. Pinout/footprint still need datasheet confirmation.</p>\";\n if(sec.length)h+=\"<details style='margin-top:10px'><summary style='cursor:pointer'>Secondary parameters (\"+sec.length+\")</summary><div style='overflow:auto'><table class='wbTable'><tbody>\"+sec.map(r=>row(r,rs.rules.indexOf(r))).join(\"\")+\"</tbody></table></div></details>\";\n return h;\n}\nfunction wbCompareHtml(){\n const d=wbData,idx=[...wbChecked].sort((a,b)=>a-b);\n if(!idx.length)return \"<p style='color:var(--muted)'>Check up to 3 candidates to compare.</p>\";\n const orig=Object.fromEntries(d.parameters.map(p=>[p.name,p.value]));\n const candMaps=idx.map(i=>Object.fromEntries((d.candidates[i].parameters||[]).map(p=>[p.name,p.value])));\n const names=[...new Set([...Object.keys(orig),...candMaps.flatMap(m=>Object.keys(m))])];\n const dirOf={};((d.rules||{}).rules||[]).forEach(r=>dirOf[r.parameter]=r.direction);\n const numOf=x=>{const m=String(x??\"\").replace(/,/g,\"\").match(/[-+]?\\d+(?:\\.\\d+)?/);return m?parseFloat(m[0]):null};\n const rows=names.map(n=>{\n  const cells=candMaps.map(m=>{const a=orig[n],b=m[n];let st=\"unknown\";\n   if(a!==undefined&&b!==undefined){if(a===b)st=\"same\";else{const an=numOf(a),bn=numOf(b),dir=dirOf[n];\n    if(an!==null&&bn!==null&&dir===\"at_least\")st=bn>an?\"better\":\"worse\";\n    else if(an!==null&&bn!==null&&dir===\"at_most\")st=bn<an?\"better\":\"worse\";\n    else st=\"different\"}}\n   return \"<td class='\"+st+\"'>\"+wbEsc(b??\"—\")+\"</td>\"}).join(\"\");\n  return \"<tr><td><b>\"+wbEsc(n)+\"</b></td><td>\"+wbEsc(orig[n]??\"—\")+\"</td>\"+cells+\"</tr>\";\n }).join(\"\");\n return \"<div style='overflow:auto'><table class='wbTable'><thead><tr><th>Parameter</th><th>\"+wbEsc(d.mpn)+\"<span class='wbSub' style='color:var(--muted)'>Original · \"+wbEsc(d.manufacturer||\"\")+\" · \"+wbPriceTxt(d.price)+\"</span></th>\"+idx.map(i=>{const c=d.candidates[i];return \"<th>\"+wbEsc(c.mpn)+\"<span class='wbSub' style='color:\"+wbColor(c.grade)+\"'>\"+wbEsc(wbShort(c.grade))+\" · \"+wbEsc(c.manufacturer||\"\")+\" · \"+wbPriceTxt(c.price)+\"</span></th>\"}).join(\"\")+\"</tr></thead><tbody>\"+rows+\"</tbody></table></div>\";\n}\nfunction wbRenderCompare(){\n document.getElementById(\"wbCompare\").innerHTML=wbCompareHtml();\n const n=wbChecked.size;\n document.getElementById(\"wbReplyBtn\").disabled=!n;\n document.getElementById(\"wbSelNote\").textContent=n?(\"Selected \"+n+\" candidate(s) for comparison and reply.\"):\"Select at least one candidate.\";\n}\ndocument.getElementById(\"wbBtn\").onclick=async()=>{\n const out=document.getElementById(\"wbOut\"),btn=document.getElementById(\"wbBtn\"),mpn=document.getElementById(\"wbMpn\").value.trim();\n if(!mpn){out.textContent=\"Enter an MPN first.\";return}\n btn.disabled=true;btn.textContent=\"Analyzing...\";out.textContent=\"Searching DigiKey...\";\n wbAdjusted=false;\n const stages=[[18,\"Identity match...\"],[42,\"Parameter rules...\"],[68,\"Candidate recall...\"],[88,\"Grading candidates...\"]];let si=0;\n wbProgress(stages[0][0],stages[0][1]);\n const progTimer=setInterval(()=>{si=Math.min(si+1,stages.length-1);wbProgress(stages[si][0],stages[si][1])},900);\n try{\n  const r=await fetch(\"/api/digikey-analyze\",{method:\"POST\",headers:{\"content-type\":\"application/json\"},body:JSON.stringify({mpn})}),d=await r.json();\n  if(!r.ok){out.innerHTML=\"<div class='alert'>\"+wbEsc(d.error||(\"HTTP \"+r.status))+\"</div>\";return}\n  clearInterval(progTimer);wbProgressDone();\n  wbData=d;wbRuleDefaults=((d.rules&&d.rules.rules)||[]).map(r=>({enabled:r.enabled!==false,direction:r.direction,tolerancePct:r.tolerancePct??(/output/i.test(r.parameter)?3:10)}));wbChecked=new Set(d.candidates.length?[wbSortedIdx()[0]]:[]);\n  wbHistSave(d.mpn,d.candidates[0]?d.candidates[0].mpn:\"\");\n  let h=\"<h2 style='margin:0 0 4px'>\"+wbEsc(d.mpn)+\" · \"+wbEsc(d.manufacturer)+\"</h2><p style='color:var(--muted);margin:0 0 8px'>\"+wbEsc(d.description)+\"</p>\";\n  h+=\"<p style='font-size:12px;color:var(--faint)'>Identity: \"+wbEsc(d.identity)+\" · Package: \"+wbEsc(d.package||\"unknown\")+\" · Category: \"+wbEsc((d.categoryPath||[]).join(\" / \"))+\" · Source: DigiKey structured parameters · Candidate pool: \"+d.poolSize+(d.datasheet?\" · <a target='_blank' rel='noreferrer' href='\"+wbEsc(d.datasheet)+\"'>Datasheet ↗</a>\":\"\")+\"</p>\";\n  h+=\"<div id='wbRulesWrap'>\"+wbRulesHtml()+\"</div>\";\n  h+=\"<h3 style='margin:22px 0 8px'>Replacement candidates</h3><div class='wbSort' id='wbSort'>\"+[[\"score\",\"Match score\",\"Highest match first\"],[\"price\",\"Price: low to high\",\"Cheapest first within each grade\"],[\"value\",\"Best value\",\"Match score per dollar\"]].map(([m,l,t])=>\"<button data-sort='\"+m+\"' title='\"+t+\"' class='\"+(wbSortMode===m?\"on\":\"\")+\"'>\"+l+\"</button>\").join(\"\")+\"<span style='color:var(--faint);font-size:11.5px;align-self:center'>Unit prices are DigiKey reference prices; break quantity varies.</span></div><div class='wbGrid'><div id='wbCandList'>\"+wbCandidatesHtml()+\"</div><div><h4 style='margin:0 0 8px'>Side-by-side comparison</h4><div id='wbCompare'></div></div></div>\";\n  h+=\"<section style='width:100%;margin-top:22px'><h3 style='margin:0 0 8px'>Customer reply</h3><p id='wbSelNote' style='color:var(--muted);margin:0 0 8px'></p>\"+\n     \"<button id='wbReplyBtn' class='btn' style='width:auto;padding:9px 16px'>Confirm selection & generate reply</button>\"+\n     \"<div id='wbReplyWrap' style='margin-top:12px;width:100%'><textarea id='wbReply' rows='14' placeholder='Select candidates, then confirm to generate the customer reply.' style='width:100%;min-height:320px;padding:14px;border:1px solid var(--line2);border-radius:10px;font:inherit;line-height:1.6;resize:vertical'></textarea><div style='margin-top:10px;display:flex;gap:10px;align-items:center;flex-wrap:wrap'><button id='wbCopy' class='btn' disabled style='width:auto;padding:10px 22px'>⧉ Copy reply</button><span id='wbReplySource' style='color:var(--faint);font-size:12px'></span></div></div></section>\";\n  out.innerHTML=h;\n  const wbReplyEl=document.getElementById(\"wbReply\"),wbCopyEl=document.getElementById(\"wbCopy\");\n  const wbSyncCopy=()=>{wbCopyEl.disabled=!wbReplyEl.value.trim()};\n  wbReplyEl.addEventListener(\"input\",wbSyncCopy);wbSyncCopy();\n  wbCopyEl.onclick=async()=>{try{await navigator.clipboard.writeText(wbReplyEl.value);wbCopyEl.textContent=\"✓ Copied\"}catch(e){wbReplyEl.select();wbCopyEl.textContent=\"Select & copy\"}setTimeout(()=>wbCopyEl.textContent=\"⧉ Copy reply\",2000)};\n  wbBindCandidates();\n  document.querySelectorAll(\"#wbSort button\").forEach(b=>b.onclick=()=>{wbSortMode=b.dataset.sort;document.querySelectorAll(\"#wbSort button\").forEach(x=>x.classList.toggle(\"on\",x===b));wbRenderCandidates()});\n  wbBindRules();\n  document.getElementById(\"wbReplyBtn\").onclick=async()=>{\n   const rb=document.getElementById(\"wbReplyBtn\");rb.disabled=true;rb.textContent=\"Generating...\";\n   wbProgress(35,\"Generating customer reply with AI...\");\n   const replyTimer=setInterval(()=>wbProgress(75,\"Generating customer reply with AI...\"),1200);\n   const idx=[...wbChecked].sort((a,b)=>a-b);\n   const orig=Object.fromEntries(wbData.parameters.map(p=>[p.name,p.value]));\n   const comparison=idx.map(i=>{const c=wbData.candidates[i];const cm=Object.fromEntries((c.parameters||[]).map(p=>[p.name,p.value]));\n    return{mpn:c.mpn,rows:Object.keys(orig).map(n=>({parameter:n,original:orig[n],candidate:cm[n]??null,status:cm[n]===undefined?\"unknown\":cm[n]===orig[n]?\"same\":\"different\"}))}});\n   try{\n    const rr=await fetch(\"/api/customer-reply\",{method:\"POST\",headers:{\"content-type\":\"application/json\"},body:JSON.stringify({original:{mpn:wbData.mpn,manufacturer:wbData.manufacturer,package:wbData.package},selected:idx.map(i=>{const c=wbData.candidates[i];return{mpn:c.mpn,manufacturer:c.manufacturer,grade:c.grade,score:c.score,package:c.package,packageDifferent:c.packageDifferent,reasons:c.reasons}}),comparison})});\n    const rd=await rr.json();\n    wbReplyEl.value=rd.reply||rd.error||\"\";wbSyncCopy();\n    document.getElementById(\"wbReplySource\").textContent=rd.source?(\"source: \"+rd.source):\"\";\n   }catch(e){document.getElementById(\"wbReplySource\").textContent=e.message}\n   finally{clearInterval(replyTimer);wbProgressDone();rb.disabled=false;rb.textContent=\"Confirm selection & generate reply\"}\n  };\n  wbRenderCompare();\n }catch(e){out.innerHTML=\"<div class='alert'>\"+wbEsc(e.message)+\"</div>\"}finally{btn.disabled=false;btn.textContent=\"Analyze\"}\n};\ndocument.getElementById(\"wbMpn\").addEventListener(\"keydown\",e=>{if(e.key===\"Enter\"){document.getElementById(\"wbDrop\").classList.add(\"hidden\");document.getElementById(\"wbBtn\").click()}});\ndocument.getElementById(\"wbClear\").onclick=()=>{const i=document.getElementById(\"wbMpn\");i.value=\"\";i.focus();wbDropRender();document.getElementById(\"wbDrop\").classList.remove(\"hidden\")};\ndocument.getElementById(\"wbMpn\").addEventListener(\"focus\",()=>{wbDropRender();document.getElementById(\"wbDrop\").classList.remove(\"hidden\")});\ndocument.getElementById(\"wbMpn\").addEventListener(\"click\",()=>{wbDropRender();document.getElementById(\"wbDrop\").classList.remove(\"hidden\")});\ndocument.addEventListener(\"click\",e=>{if(!e.target.closest(\".wbSearchWrap\"))document.getElementById(\"wbDrop\").classList.add(\"hidden\")});\ndocument.getElementById(\"wbHistBtn\").onclick=()=>{wbHistRender();document.getElementById(\"wbHist\").classList.toggle(\"hidden\")};\n</script>\n<footer>SpecLens · Structured parameters from DigiKey · Confirm pinout and datasheet conditions before recommending a replacement</footer></main></body></html>"
const cors={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Methods":"GET, POST, OPTIONS","Access-Control-Allow-Headers":"Content-Type"};
const reply=(d,s=200,h={})=>new Response(JSON.stringify(d),{status:s,headers:{"Content-Type":"application/json; charset=utf-8",...cors,...h}});
const clean=s=>String(s||"").toLowerCase().replace(/\s+/g," ").replace(/[‐‑‒–—]/g,"-").trim();
function doclingPages(document){
 const buckets=new Map();
 const add=(page,text)=>{
  const value=String(text||"").trim();
  if(!value||!Number.isInteger(page)||page<1)return;
  if(!buckets.has(page))buckets.set(page,[]);
  const list=buckets.get(page);
  if(!list.includes(value))list.push(value);
 };
 const walk=(node,inheritedPages=[])=>{
  if(!node||typeof node!=="object")return;
  if(Array.isArray(node)){for(const item of node)walk(item,inheritedPages);return}
  let pages=inheritedPages;
  if(Array.isArray(node.prov)){
   const found=node.prov.map(x=>Number(x?.page_no??x?.page)).filter(x=>Number.isInteger(x)&&x>=1);
   if(found.length)pages=[...new Set(found)];
  }
  if(pages.length){
   for(const key of ["text","orig","caption","label","content"]){
    if(typeof node[key]==="string")for(const page of pages)add(page,node[key]);
   }
  }
  for(const [key,value] of Object.entries(node)){
   if(key==="prov"||["text","orig","caption","label","content"].includes(key))continue;
   if(value&&typeof value==="object")walk(value,pages);
  }
 };
 walk(document);
 return [...buckets.entries()].sort((a,b)=>a[0]-b[0]).map(([page,parts])=>({page,text:parts.join("\n")}));
}

let DGK_RULE_CACHE={};let DGK_TOKEN=null,DGK_TOKEN_EXP=0;
export default {async fetch(req,env){
 const u=new URL(req.url);if(req.method==="OPTIONS")return new Response(null,{headers:cors});
 if(u.pathname==="/api/search"&&req.method==="POST"){
  try{
   if(!env.MOUSER)return reply({error:"Mouser service binding is missing."},503);
   const b=await req.json(),keyword=String(b.keyword||"").trim();
   if(!keyword||keyword.length>120)return reply({error:"Enter a search keyword."},400);
   const upstream=await env.MOUSER.fetch(new Request("https://supplier-api.internal/api/mouser/batch",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({mpns:[keyword]})}));
   const d=await upstream.json().catch(()=>({}));
   if(!upstream.ok)return reply({error:"Mouser search failed.",detail:d},502);
   const entry=(d.results||[])[0]||{};
   const parts=(entry.parts||[]).slice(0,40).map(p=>({manufacturerPartNumber:p.manufacturerPartNumber,manufacturer:p.manufacturer,mouserPartNumber:p.mouserPartNumber,description:p.description,availability:p.availability,dataSheetUrl:p.dataSheetUrl,productDetailUrl:p.productDetailUrl,productAttributes:p.productAttributes||p.ProductAttributes||null,category:p.category||null,lifecycleStatus:p.lifecycleStatus||null}));
   return reply({keyword,status:entry.status||null,totalCount:entry.totalCount??null,returnedCount:parts.length,parts});
  }catch(e){return reply({error:"Mouser search failed.",detail:String(e?.message||e)},502)}
 }
 if(u.pathname==="/api/candidates"&&req.method==="POST"){
  try{
   if(!env.MOUSER)return reply({error:"Mouser service binding is missing."},503);
   const b=await req.json(),mpn=String(b.mpn||"").trim();
   if(!mpn)return reply({error:"Missing original MPN."},400);
   const SEEDS={"LM1117MPX-3.3/NOPB":["LM1117MPX-3.3/NOPB","LM1117MP-3.3/NOPB","LM1117DT-3.3/NOPB","NCP1117ST33T3G","LD1117S33CTR","AP1117E33G-13","TLV1117LV33DCYR"],"TLV1117LV33DCYR":["TLV1117LV33DCYR","LM1117MPX-3.3/NOPB","NCP1117ST33T3G","LD1117S33CTR","AP1117E33G-13"],"LM358DR":["LM358DR","LM358DR2G","LM358DT","LM358BIDR","LM358APDR","MCP6002-I/SN"],"MCP6002-I/SN":["MCP6002-I/SN","LM358DR","LM358DR2G","LM358DT"],"IRLZ44N":["IRLZ44N","IRFZ44N","IRL540N","IRF540N"],"IRFZ44N":["IRFZ44N","IRLZ44N","IRF540N","IRL540N"]};
   const probes=(SEEDS[mpn.toUpperCase()]||[mpn]).slice(0,10);
   const upstream=await env.MOUSER.fetch(new Request("https://supplier-api.internal/api/mouser/batch",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({mpns:probes})}));
   const d=await upstream.json().catch(()=>({}));
   if(!upstream.ok)return reply({error:"Mouser candidate search failed.",detail:d},502);
   const out=[];
   (d.results||[]).forEach((entry,i)=>{
    const p=entry&&entry.parts&&entry.parts[0];
    if(!p||!p.manufacturerPartNumber)return;
    if(entry.status==="NEAR_MATCH")return;
    if(!p.mouserPartNumber||p.mouserPartNumber==="N/A")return;
    out.push({probe:probes[i],mpn:p.manufacturerPartNumber,manufacturer:p.manufacturer,mouserPartNumber:p.mouserPartNumber,description:p.description||"",availability:p.availability||"",dataSheetUrl:p.dataSheetUrl||"",productDetailUrl:p.productDetailUrl||"",isOriginal:probes[i].toUpperCase()===mpn.toUpperCase()});
   });
   let recall=null;
   const DEMO_SKIP=new Set(["LM1117MPX-3.3/NOPB","TLV1117LV33DCYR","LM358DR","MCP6002-I/SN","IRLZ44N","IRFZ44N","GRM21BC71E106KE01L","GRM21BR61E106MA73L"]);
   if(env.MOUSER_SEARCH_KEY&&!DEMO_SKIP.has(mpn.toUpperCase())){
    try{
     const U=mpn.toUpperCase();
     const root=(U.match(/^[A-Z]+\d+/)||U.match(/^\d+[A-Z]+\d+/)||U.match(/^[A-Z]{2,}/)||U.match(/^\d{4}/)||[])[0]||"";
     const fam=(U.match(/\d{3,4}/)||[])[0];
     const voltOf=s=>{const u=String(s||"").toUpperCase();if(/ADJ/.test(u))return "ADJ";let m=u.match(/[-/](\d\.\d)(?=[^0-9]|$)/);if(m)return m[1];m=u.match(/[A-Z](\d)(\d)[A-Z]/);if(m)return m[1]+"."+m[2];m=u.match(/(?:^|[^0-9])78(05|06|08|09|10|12|15|18|24)(?:[^0-9]|$)/);if(m)return String(parseInt(m[1],10));return null};
     const capOfDesc=s=>{const m=String(s||"").match(/(\d+(?:\.\d+)?)\s*(uF|µF|nF|pF)/i);if(!m)return null;let v=parseFloat(m[1]);const u=m[2].toLowerCase();if(u==="nf")v=v/1000;else if(u==="pf")v=v/1000000;return v};
     const capOfMpn=s=>{const m=String(s||"").toUpperCase().match(/[A-Z]([1-9])(\d)([0-6])[A-Z]/);if(!m)return null;return parseInt(m[1]+m[2],10)*Math.pow(10,parseInt(m[3],10))/1000000};
     const odesc=String(b.desc||"");
     const targetV=voltOf(mpn);
     const capCode=(()=>{const m=mpn.toUpperCase().match(/[A-Z]([1-9])(\d)([0-6])[A-Z]/);return m?m[1]+m[2]+m[3]:null})();
     const targetCap=b.category==="cap"?(capOfDesc(odesc)||capOfMpn(mpn)):null;
     const resOf=s=>{const m=String(s||"").match(/(\d+(?:\.\d+)?)\s*([KM])?\s*(?:OHMS?|Ω)/i);if(!m)return null;let v=parseFloat(m[1]);if(m[2])v*=(m[2].toUpperCase()==="M"?1000000:1000);return v};
     const indOf=s=>{const m=String(s||"").match(/(\d+(?:\.\d+)?)\s*(uH|µH|nH|mH)/i);if(!m)return null;let v=parseFloat(m[1]);const u=m[2].toLowerCase();if(u==="nh")v=v/1000;else if(u==="mh")v=v*1000;return v};
     const freqOf=s=>{const m=String(s||"").match(/(\d+(?:\.\d+)?)\s*(MHz|kHz|Hz)/i);if(!m)return null;let v=parseFloat(m[1]);const u=m[2].toLowerCase();if(u==="khz")v=v/1000;else if(u==="hz")v=v/1000000;return v};
     const eiaOhm=s=>{const m=String(s||"").toUpperCase().match(/[A-Z]([1-9])(\d)([0-6])[A-Z]/);if(!m)return null;return parseInt(m[1]+m[2],10)*Math.pow(10,parseInt(m[3],10))};
     const targetRes=b.category==="resistor"?resOf(odesc):null;
     const targetInd=b.category==="inductor"?indOf(odesc):null;
     const polOf=s=>{const t=String(s||"");const n=/N[- ]?CH/i.test(t),p=/P[- ]?CH/i.test(t);return n&&p?null:(n?"N":(p?"P":null))};
     const pol=polOf(odesc);
     const gate=p=>{
      const cm=String(p.ManufacturerPartNumber||"").toUpperCase(),cd=String(p.Description||"");
      if(b.category==="ldo"){if(!/Regulator/i.test(cd))return false;if(!fam||!cm.includes(fam))return false;if(!targetV||targetV==="ADJ")return true;return voltOf(p.ManufacturerPartNumber)===targetV}
      if(b.category==="mosfet"){if(!/MOSFET|MOSFT/i.test(cd))return false;const cp=polOf(cd);if(pol&&cp&&pol!==cp)return false;return true}
      if(b.category==="opamp"){return /Amplifier|Op Amp/i.test(cd)}
      if(b.category==="cap"){if(targetCap==null)return /Capacitor|MLCC/i.test(cd);const cv=capOfDesc(cd);if(cv==null)return false;return Math.abs(cv-targetCap)/targetCap<0.02}
      if(b.category==="diode"){return /Diode|Rectifier|Zener|Schottky/i.test(cd)}
      if(b.category==="bjt"){return /Bipolar|BJT/i.test(cd)}
      if(b.category==="resistor"){if(targetRes==null||targetRes<=0)return /Resistor/i.test(cd);const rv=resOf(cd);if(rv==null)return false;return Math.abs(rv-targetRes)/targetRes<0.02}
      if(b.category==="inductor"){if(targetInd==null)return /Inductor/i.test(cd);const iv=indOf(cd);if(iv==null)return false;return Math.abs(iv-targetInd)/targetInd<0.02}
      if(b.category==="crystal"){if(!/Crystal|Oscillator/i.test(cd))return false;const cf=freqOf(cd),of=freqOf(odesc);if(cf!=null&&of!=null)return Math.abs(cf-of)/of<0.01;return true}
      if(b.category==="led"){if(!/LED|Light Emitting/i.test(cd))return false;const wv=s=>{const m=String(s||"").match(/(\d{3})\s*nm/i);return m?parseInt(m[1],10):null};const cw=wv(cd),ow=wv(odesc);if(cw!=null&&ow!=null)return Math.abs(cw-ow)<=15;return true}
      if(b.category==="tvs"){if(!/TVS|Transient Voltage|ESD/i.test(cd))return false;const vv=s=>{const m=String(s||"").match(/(\d+(?:\.\d+)?)\s*V(?:\s|,|$)/);return m?parseFloat(m[1]):null};const cv2=vv(cd),ov3=vv(odesc);if(cv2!=null&&ov3!=null)return Math.abs(cv2-ov3)/ov3<0.02;return true}
      if(b.category==="ferrite"){if(!/Ferrite/i.test(cd))return false;const zv=resOf(cd)??eiaOhm(cm),oz=resOf(odesc)??eiaOhm(U);if(zv!=null&&oz!=null&&oz>0)return Math.abs(zv-oz)/oz<0.05;return true}
      if(b.category==="fuse"){if(!/\bFuse/i.test(cd))return false;const av=s=>{const m=String(s||"").match(/(\d+(?:\.\d+)?|\.\d+)\s*A\b/);return m?parseFloat(m[1]):null};const ca=av(cd),oa=av(odesc);if(ca!=null&&oa!=null)return Math.abs(ca-oa)/oa<0.02;return true}
      if(b.category==="thermistor"){if(!/Thermistor/i.test(cd))return false;const rv2=resOf(cd)??eiaOhm(cm),ov2=resOf(odesc)??eiaOhm(U);if(rv2!=null&&ov2!=null&&ov2>0)return Math.abs(rv2-ov2)/ov2<0.02;return true}
      return true;
     };
     if(root){
      const kw=b.category==="cap"&&capCode?root+" "+capCode:root;
      const kr=await fetch("https://api.mouser.com/api/v1/search/keyword?apiKey="+encodeURIComponent(env.MOUSER_SEARCH_KEY||"")+"",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({SearchByKeywordRequest:{keyword:kw,records:50,startingRecord:0,searchOptions:""}})});
      const kd=await kr.json().catch(()=>null);
      const kparts=(kd&&kd.SearchResults&&kd.SearchResults.Parts)||[];
      const seen=new Set(out.map(x=>x.mpn.toUpperCase()));
      let matched=0;
      for(const p of kparts){
       if(!p.MouserPartNumber||p.MouserPartNumber==="N/A"||!p.ManufacturerPartNumber)continue;
       const cm=String(p.ManufacturerPartNumber).toUpperCase();
       if(!gate(p))continue;
       matched++;
       if(seen.has(cm))continue;
       seen.add(cm);
       out.push({probe:"recall:"+root,mpn:p.ManufacturerPartNumber,manufacturer:p.Manufacturer,mouserPartNumber:p.MouserPartNumber,description:p.Description||"",availability:"",dataSheetUrl:p.DataSheetUrl||"",productDetailUrl:"",isOriginal:cm===U,source:"keyword-recall"});
      }
      recall={keyword:kw,total:(kd&&kd.SearchResults&&kd.SearchResults.NumberOfResult)||kparts.length,returned:kparts.length,matched,targetVoltage:targetV,targetCap};
     }
    }catch(e){recall={error:String(e?.message||e)}}
   }
   return reply({probesTried:probes.length,verifiedCount:out.length,candidates:out.slice(0,18),recall});
  }catch(e){return reply({error:"Mouser candidate search failed.",detail:String(e?.message||e)},502)}
 }
 if(u.pathname==="/api/mouser"&&req.method==="POST"){
  try{
   if(!env.MOUSER)return reply({error:"Mouser service binding is missing."},503);
   const b=await req.json(),mpn=String(b.mpn||"").trim();
   if(!mpn||mpn.length>100)return reply({error:"Enter a valid MPN."},400);
   const upstream=await env.MOUSER.fetch(new Request("https://supplier-api.internal/api/mouser/batch",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({mpns:[mpn]})}));
   const d=await upstream.json().catch(()=>({}));
   if(!upstream.ok)return reply({error:"Mouser lookup failed.",detail:d},502);
   const entry=(d.results||[])[0],p=entry&&entry.parts&&entry.parts[0];
   if(entry&&entry.status==="API_ERROR")return reply({error:"Mouser Search API request failed: "+JSON.stringify(entry.diagnostics||[])},502);
   if(!p)return reply({error:"Mouser did not return a usable product candidate for "+mpn+".",lookup:entry||d},404);
   const exact=String(p.manufacturerPartNumber||"").trim().toUpperCase()===mpn.toUpperCase()&&(entry.status!=="NEAR_MATCH");
   const DS_FALLBACKS={"LM358DR":{mfr:"Texas Instruments",url:"https://www.ti.com/lit/ds/symlink/lm358.pdf"},"LM1117MPX-3.3/NOPB":{mfr:"Texas Instruments",url:"https://www.ti.com/lit/ds/symlink/lm1117.pdf"},"TLV1117LV33DCYR":{mfr:"Texas Instruments",url:"https://www.ti.com/lit/ds/symlink/tlv1117lv.pdf"},"NCP1117ST33T3G":{mfr:"onsemi",url:"https://www.onsemi.com/pdf/datasheet/ncp1117-d.pdf"},"LD1117S33CTR":{mfr:"STMicroelectronics",url:"https://www.st.com/resource/en/datasheet/ld1117.pdf"}};
   const fbEntry=DS_FALLBACKS[mpn.toUpperCase()]||(/^(LM1117|TLV1117)/.test(mpn.toUpperCase())?{mfr:"Texas Instruments",url:"https://www.ti.com/lit/ds/symlink/"+(mpn.toUpperCase().startsWith("TLV1117")?"tlv1117lv.pdf":"lm1117.pdf")}:null);const tiFallback=exact&&fbEntry&&String(p.manufacturer||"").toLowerCase().includes(fbEntry.mfr.toLowerCase())?fbEntry.url:null;
   const resolvedDataSheetUrl=p.dataSheetUrl||tiFallback;
   
   return reply({product:{input:mpn,requestedMpn:mpn,mouserPartNumber:p.mouserPartNumber,manufacturerPartNumber:p.manufacturerPartNumber,manufacturer:p.manufacturer,description:(entry.status==="NEAR_MATCH"?"SUFFIX VARIANT — requested "+mpn+"; Mouser returned "+p.manufacturerPartNumber+". Confirm packaging/order suffix. ":"")+p.description,availability:p.availability,dataSheetUrl:resolvedDataSheetUrl,dataSheetSource:p.dataSheetUrl?"Mouser":(fbEntry?fbEntry.mfr+" official fallback":""),productDetailUrl:p.productDetailUrl,status:entry.status,matchType:entry.matchType||"exact",requiresReview:entry.status==="NEAR_MATCH",category:p.category||p.Category||"",datasheetMissing:!resolvedDataSheetUrl,warning:entry.status==="NEAR_MATCH"?"Mouser returned a suffix variant, not an exact MPN match. Confirm packaging and ordering suffix before using this datasheet.":null}});
  }catch(e){return reply({error:"Mouser lookup failed.",detail:String(e?.message||e)},502)}
 } if(u.pathname==="/api/tomarkdown"&&req.method==="POST"){
  const startedAt=Date.now(),diagnosticId=crypto.randomUUID();
  const log=(event,details={})=>console.log(JSON.stringify({component:"speclens-tomarkdown",diagnosticId,event,elapsedMs:Date.now()-startedAt,...details}));
  try{
   const bytes=await req.arrayBuffer();
   if(!bytes.byteLength||bytes.byteLength>18000000)return reply({error:"PDF must be between 1 byte and 18 MB for Workers AI conversion.",diagnosticId},413);
   const filename=(req.headers.get("X-Filename")||"datasheet.pdf").replace(/[^a-z0-9._-]/gi,"_").slice(0,100);
   log("request_started",{filename,byteLength:bytes.byteLength});
   const converted=await env.AI.toMarkdown([{name:filename,blob:new Blob([bytes],{type:"application/pdf"})}]);
   const items=Array.isArray(converted)?converted:[converted];
   const okItem=items.find(x=>x&&x.format==="markdown"&&typeof x.data==="string"&&x.data.trim().length>0);
   log("conversion_response",{itemCount:items.length,formats:items.map(x=>x?.format??null),okDataLength:okItem?okItem.data.length:null});
   if(!okItem){const errItem=items.find(x=>x&&x.format==="error");return reply({error:"Workers AI toMarkdown returned no markdown text.",detail:errItem?String(errItem.data||"").slice(0,500):null,diagnosticId},502)}
   const badChars=(okItem.data.match(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFD]/g)||[]).length,badRatio=badChars/Math.max(1,okItem.data.length);
   log("quality_check",{badChars,badRatio:Number(badRatio.toFixed(4))});
   if(badRatio>0.03)return reply({error:"Workers AI markdown failed the text-quality gate (garbled text layer).",badRatio:Number(badRatio.toFixed(4)),diagnosticId},502);
   const chunks=[];let current="";
   const push=()=>{if(current.trim())chunks.push(current);current=""};
   for(const para of okItem.data.split(/\n{2,}/)){
    if(para.length>7500){push();for(let k=0;k<para.length;k+=7500)chunks.push(para.slice(k,k+7500));continue}
    if(current.length+para.length+2>7500)push();
    current=current?current+"\n\n"+para:para;
   }
   push();
   let pages=chunks.map((text,i)=>({page:i+1,text}));
   let characters=pages.reduce((n,x)=>n+x.text.length,0);
   let truncated=false;
   if(characters>42000){truncated=true;const scored=pages.map(p=>({p,hits:(p.text.match(/\b(MIN|TYP|MAX|UNIT|PARAMETER)\b/g)||[]).length+(p.text.includes("Electrical Characteristics")?10:0)}));const ranked=[...scored].sort((a,b)=>b.hits-a.hits);const keep=new Set([pages[0].page]);let total=pages[0].text.length;for(const r of ranked){if(keep.has(r.p.page))continue;if(total+r.p.text.length>42000)continue;keep.add(r.p.page);total+=r.p.text.length}pages=pages.filter(p=>keep.has(p.page));characters=total}
   if(!pages.length||!characters)return reply({error:"Workers AI markdown produced no usable text.",diagnosticId},502);
   log("conversion_completed",{pages:pages.length,characters,truncated});
   return reply({parser:"Workers AI toMarkdown",pages,characters,truncated,diagnosticId});
  }catch(e){log("conversion_exception",{message:String(e?.message||e)});return reply({error:"Workers AI toMarkdown conversion failed.",detail:String(e?.message||e),diagnosticId},502)}
 } if(u.pathname==="/api/docling"&&req.method==="POST"){
  const startedAt=Date.now(),diagnosticId=crypto.randomUUID();
  const log=(event,details={})=>console.log(JSON.stringify({component:"speclens-docling",diagnosticId,event,elapsedMs:Date.now()-startedAt,...details}));
  try{
   const endpoint=new URL(env.DOCLING_URL||"https://bibyutatsu-hf-docling-serve.hf.space/v1/convert/file");
   if(endpoint.protocol!=="https:"||endpoint.hostname!=="bibyutatsu-hf-docling-serve.hf.space"||endpoint.pathname!=="/v1/convert/file")return reply({error:"Docling endpoint is not the approved public conversion endpoint.",diagnosticId},400);
   const bytes=await req.arrayBuffer();
   if(!bytes.byteLength||bytes.byteLength>18000000)return reply({error:"PDF must be between 1 byte and 18 MB for Docling parsing.",diagnosticId},413);
   const filename=(req.headers.get("X-Filename")||"datasheet.pdf").replace(/[^a-z0-9._-]/gi,"_").slice(0,100);
   log("request_started",{filename,byteLength:bytes.byteLength});
   const form=new FormData();
   form.append("files",new Blob([bytes],{type:"application/pdf"}),filename);
   const upstream=await fetch(endpoint.toString(),{method:"POST",body:form,signal:AbortSignal.timeout(120000)});
   const data=await upstream.json().catch(()=>({}));
   log("upstream_response",{status:upstream.status,contentType:upstream.headers.get("content-type"),durationMs:Date.now()-startedAt,responseKeys:Object.keys(data||{}),upstreamDetail:data?.detail||data?.error||null});
   if(!upstream.ok)return reply({error:"Docling conversion failed; PDF.js fallback should be used.",upstreamStatus:upstream.status,detail:data,diagnosticId},502);
   const document=data.document?.json_content;
   if(!document){
    const mdRaw=data.document?.md_content;
    if(typeof mdRaw!=="string"||!mdRaw.trim())return reply({error:"Docling returned no structured JSON document; PDF.js fallback should be used.",responseKeys:Object.keys(data||{}),documentKeys:Object.keys(data.document||{}),diagnosticId},502);
    let md=mdRaw.replace(/!\[Image\]\(data:image\/[^)]*\)/g,"[image]");
    const gHits=(md.match(/\/G\d+/g)||[]).length;
    let gDecoded=false;
    if(gHits>200){md=md.replace(/\/G(\d+)/g,(m,n)=>{const c=Number(n);return c>=32&&c<127?String.fromCharCode(c):" "});gDecoded=true}
    const chunks=[];let current="";
    const push=()=>{if(current.trim())chunks.push(current);current=""};
    for(const para of md.split(/\n{2,}/)){
     if(para.length>7500){push();for(let k=0;k<para.length;k+=7500)chunks.push(para.slice(k,k+7500));continue}
     if(current.length+para.length+2>7500)push();
     current=current?current+"\n\n"+para:para;
    }
    push();
    let mdPages=chunks.map((text,i)=>({page:i+1,text}));
    let mdChars=mdPages.reduce((n,x)=>n+x.text.length,0);
    let mdTruncated=false;
    if(mdChars>42000){mdTruncated=true;const kept=[];let total=0;for(const p of mdPages){if(total+p.text.length>42000)break;kept.push(p);total+=p.text.length}mdPages=kept;mdChars=total}
    if(!mdPages.length||!mdChars)return reply({error:"Docling markdown contained no usable text; PDF.js fallback should be used.",diagnosticId},502);
    log("conversion_completed_markdown",{pages:mdPages.length,characters:mdChars,gDecoded,gHits,truncated:mdTruncated,processingTime:data.processing_time??null});
    return reply({parser:"Docling",pages:mdPages,markdownAvailable:true,markdownFallback:true,gDecoded,truncated:mdTruncated,processingTime:data.processing_time??null,stats:{pages:mdPages.length,characters:mdChars},diagnosticId});
   }
   const pages=doclingPages(document);
   if(!pages.length)return reply({error:"Docling JSON contained no page-level text provenance; PDF.js fallback should be used.",diagnosticId},502);
   const limited=pages.map(x=>({page:x.page,text:x.text.slice(0,9000)}));
   const characters=limited.reduce((n,x)=>n+x.text.length,0);
   log("conversion_completed",{pages:limited.length,characters,processingTime:data.processing_time??null});
   if(characters>42000)return reply({error:"Docling output exceeds the 42,000-character extraction limit; PDF.js fallback should be used.",diagnosticId},413);
   return reply({parser:"Docling",pages:limited,markdownAvailable:!!data.document?.md_content,processingTime:data.processing_time??null,stats:{pages:limited.length,characters},diagnosticId});
  }catch(e){log("conversion_failed",{errorName:e?.name||"Error",detail:String(e?.message||e),stack:String(e?.stack||"").slice(0,1000)});return reply({error:"Docling parser request failed; PDF.js fallback should be used.",detail:String(e?.message||e),diagnosticId},502)}
 } if(u.pathname==="/api/pdf"&&req.method==="GET"){
  const startedAt=Date.now(),diagnosticId=crypto.randomUUID();
  const log=(event,details={})=>console.log(JSON.stringify({component:"speclens-pdf-proxy",diagnosticId,event,elapsedMs:Date.now()-startedAt,...details}));
  const response=(payload,status)=>reply({...payload,diagnosticId},status,{"X-Diagnostic-Id":diagnosticId});
  let parsed;
  try{
   const target=u.searchParams.get("url");
   if(!target)return response({error:"Missing URL"},400);
   parsed=new URL(target);
   const host=parsed.hostname.toLowerCase(),isMouser=host==="mouser.com"||host.endsWith(".mouser.com"),isApprovedTi=host==="www.ti.com"&&["/lit/ds/symlink/lm358.pdf","/lit/ds/symlink/lm1117.pdf","/lit/ds/symlink/tlv1117lv.pdf","/lit/ds/symlink/lm324.pdf","/lit/ds/symlink/tl072.pdf","/lit/ds/symlink/opa2134.pdf","/lit/ds/symlink/tlv755p.pdf","/lit/ds/symlink/tpd2eusb30.pdf"].includes(parsed.pathname),isApprovedFb=(host==="www.onsemi.com"&&["/pdf/datasheet/ncp1117-d.pdf","/pdf/datasheet/mc7800-d.pdf","/pdf/datasheet/1n4148-d.pdf","/pdf/datasheet/1n4001-d.pdf","/pdf/datasheet/mmbt3904lt1-d.pdf"].includes(parsed.pathname))||(host==="www.diodes.com"&&parsed.pathname==="/assets/Datasheets/DMG3414U.pdf")||(host==="www.st.com"&&parsed.pathname==="/resource/en/datasheet/ld1117.pdf");if(!isMouser&&!isApprovedTi&&!isApprovedFb)return response({error:"Only Mouser datasheet hosts and approved manufacturer datasheets are allowed."},403);
   if(parsed.hostname==="www.mouser.com")parsed.hostname="mouser.com";log("request_started",{method:"GET",host:parsed.hostname,path:parsed.pathname,hasQuery:!!parsed.search});
   const headers={"User-Agent":"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36","Accept":"application/pdf,application/octet-stream;q=0.9,*/*;q=0.8","Accept-Language":"en-US,en;q=0.9","Referer":"https://www.mouser.com/"};
   let upstream=null;const attempts=[];
   for(let attempt=1;attempt<=2;attempt++){
    const attemptStarted=Date.now();
    try{
     upstream=await fetch(parsed.toString(),{headers:attempt===1?headers:{...headers,"Cache-Control":"no-cache","Pragma":"no-cache"},redirect:"follow",signal:AbortSignal.timeout(25000)});
     const meta={attempt,status:upstream.status,statusText:upstream.statusText,durationMs:Date.now()-attemptStarted,contentType:upstream.headers.get("content-type"),contentLength:upstream.headers.get("content-length"),server:upstream.headers.get("server"),cfRay:upstream.headers.get("cf-ray"),retryAfter:upstream.headers.get("retry-after"),finalHost:upstream.url?new URL(upstream.url).hostname:null,finalPath:upstream.url?new URL(upstream.url).pathname:null};
     attempts.push(meta);log("upstream_response",meta);
     if(upstream.ok||![403,429,500,502,520,522,523,524].includes(upstream.status)||attempt===2)break;
     log("retry_scheduled",{attempt,nextAttempt:attempt+1,reason:"retryable_upstream_status"});
    }catch(fetchError){
     const err={attempt,durationMs:Date.now()-attemptStarted,errorName:fetchError?.name||"Error",error:String(fetchError?.message||fetchError)};
     attempts.push(err);log("upstream_fetch_exception",err);if(attempt===2)throw fetchError;
    }
   }
   if(!upstream)throw new Error("No upstream response was received");
   const mouserPath=parsed.pathname.toLowerCase();
   const officialFallback=mouserPath.includes("irlz44n")?"https://www.infineon.com/assets/row/public/documents/24/49/infineon-irlz44n-datasheet-en.pdf":null;
   const upstreamType=(upstream.headers.get("content-type")||"").toLowerCase();
   if(officialFallback&&(!upstream.ok||upstreamType.includes("text/html"))){
    log("manufacturer_fallback_started",{manufacturer:"Infineon",reason:upstream.ok?"mouser_returned_html_not_pdf":"mouser_upstream_http_error",fallbackHost:"www.infineon.com",fallbackPath:"/assets/row/public/documents/24/49/infineon-irlz44n-datasheet-en.pdf"});
    try{
     const fallbackResponse=await fetch(officialFallback,{headers:{"User-Agent":"Mozilla/5.0 SpecLens datasheet retrieval","Accept":"application/pdf,application/octet-stream;q=0.9,*/*;q=0.8"},redirect:"follow",signal:AbortSignal.timeout(25000)});
     const fallbackBytes=await fallbackResponse.arrayBuffer();
     const fallbackSignature=new TextDecoder().decode(fallbackBytes.slice(0,5));
     const fallbackMeta={status:fallbackResponse.status,contentType:fallbackResponse.headers.get("content-type"),byteLength:fallbackBytes.byteLength,signature:fallbackSignature,finalHost:fallbackResponse.url?new URL(fallbackResponse.url).hostname:null};
     log("manufacturer_fallback_response",fallbackMeta);
     if(fallbackResponse.ok&&fallbackSignature==="%PDF-"){
      log("manufacturer_fallback_success",{manufacturer:"Infineon",byteLength:fallbackBytes.byteLength,totalDurationMs:Date.now()-startedAt});
      return new Response(fallbackBytes,{status:200,headers:{"Content-Type":"application/pdf","Content-Length":String(fallbackBytes.byteLength),"Cache-Control":"private, max-age=300","X-Content-Type-Options":"nosniff","Access-Control-Allow-Origin":"*","X-Diagnostic-Id":diagnosticId,"X-Datasheet-Source":"Infineon official fallback"}});
     }
     const fallbackPreview=new TextDecoder().decode(fallbackBytes.slice(0,500)).replace(/(cookie|authorization|api[-_ ]?key|token)\s*[:=]\s*[^\s<,;]+/gi,"$1=[REDACTED]");
     log("manufacturer_fallback_invalid",{...fallbackMeta,preview:fallbackPreview});
    }catch(fallbackError){
     log("manufacturer_fallback_exception",{errorName:fallbackError?.name||"Error",detail:String(fallbackError?.message||fallbackError),stack:String(fallbackError?.stack||"").slice(0,1000)});
    }
   }
   if(!upstream.ok){
    const bodyText=(await upstream.text().catch(e=>"BODY_READ_ERROR: "+String(e?.message||e))).slice(0,1200);
    const safeBody=bodyText.replace(/(cookie|authorization|api[-_ ]?key|token)\s*[:=]\s*[^\s<,;]+/gi,"$1=[REDACTED]");
    log("upstream_failed",{finalStatus:upstream.status,bodyPreview:safeBody,attemptCount:attempts.length});
    return response({error:"Mouser did not provide the datasheet PDF.",upstreamStatus:upstream.status,upstreamStatusText:upstream.statusText,upstreamContentType:upstream.headers.get("content-type"),upstreamServer:upstream.headers.get("server"),upstreamCfRay:upstream.headers.get("cf-ray"),upstreamFinalHost:upstream.url?new URL(upstream.url).hostname:null,attempts,detail:safeBody||null,host:parsed.hostname},502);
   }
   const bytes=await upstream.arrayBuffer(),signature=new TextDecoder().decode(bytes.slice(0,5));
   log("upstream_body_received",{status:upstream.status,byteLength:bytes.byteLength,signature,contentType:upstream.headers.get("content-type"),finalHost:upstream.url?new URL(upstream.url).hostname:null});
   if(signature!=="%PDF-"){
    const preview=new TextDecoder().decode(bytes.slice(0,500)).replace(/(cookie|authorization|api[-_ ]?key|token)\s*[:=]\s*[^\s<,;]+/gi,"$1=[REDACTED]");
    log("invalid_pdf_signature",{byteLength:bytes.byteLength,signature,preview});
    return response({error:"The datasheet URL did not return a PDF file.",upstreamStatus:upstream.status,upstreamContentType:upstream.headers.get("content-type"),responsePreview:preview,host:parsed.hostname,attempts},502);
   }
   log("pdf_proxy_success",{byteLength:bytes.byteLength,totalDurationMs:Date.now()-startedAt});
   return new Response(bytes,{status:200,headers:{"Content-Type":"application/pdf","Content-Length":String(bytes.byteLength),"Cache-Control":"private, max-age=300","X-Content-Type-Options":"nosniff","Access-Control-Allow-Origin":"*","X-Diagnostic-Id":diagnosticId}});
  }catch(e){
   const err={errorName:e?.name||"Error",detail:String(e?.message||e),stack:String(e?.stack||"").slice(0,1800)};
   log("pdf_proxy_exception",err);return response({error:"PDF proxy failed before a valid PDF response was produced.",...err},502);
  }
 }
 if(u.pathname==="/api/extract"&&req.method==="POST"){
  const startedAt=Date.now(),diagnosticId=crypto.randomUUID();
  const log=(event,details={})=>console.log(JSON.stringify({component:"speclens-extract",diagnosticId,event,elapsedMs:Date.now()-startedAt,...details}));
  try{
   const b=await req.json(),p=P[b.category];
   if(!p)return reply({error:"Unsupported category.",diagnosticId},400);
   if(!Array.isArray(b.pages)||!b.pages.length){log("no_pages_received",{category:b.category});return reply({error:"No PDF text received.",diagnosticId},400)}
   const pages=b.pages.filter(x=>Number.isInteger(x.page)&&typeof x.text==="string").map(x=>({page:x.page,text:x.text.slice(0,9000)}));
   const totalCharacters=pages.reduce((n,x)=>n+x.text.length,0),nonEmptyPages=pages.filter(x=>x.text.trim().length>0).length;
   log("request_received",{category:b.category,parser:b.parser||"unknown",receivedPages:b.pages.length,validPages:pages.length,nonEmptyPages,totalCharacters,pageCharacterCounts:pages.map(x=>({page:x.page,characters:x.text.length}))});
   if(!totalCharacters){log("no_selectable_text",{parser:b.parser||"unknown",pageCount:pages.length});return reply({error:"The PDF was opened, but no selectable text could be extracted. This file may be scanned or the PDF text layer is unavailable; OCR parsing is required.",diagnosticId,diagnostics:{parser:b.parser||"unknown",pages:pages.length,nonEmptyPages,totalCharacters}},422)}
   if(totalCharacters>42000)return reply({error:"Text exceeds 42,000 characters.",diagnosticId},413);
   const fields=p.fields.map(f=>({key:f[0],name:f[1],expected_unit:f[2],required:f[3]}));
   const system="Extract only explicit facts from this electronic component datasheet. Never guess, infer, calculate, or convert. Category: "+p.label+". Use only supplied parameter keys. Return min, typ, max separately; preserve original printed values and units; include test condition, exact 1-based page number, and a short verbatim evidence quote from that page. Use null for absent values. Distinguish absolute maximum ratings from recommended operating conditions. For MOSFETs, do not confuse VGS(th) with gate drive voltage."+((b.mpn||b.selectFor)?" The requested part is "+String(b.mpn||b.selectFor)+(b.variantHint?" ("+String(b.variantHint).slice(0,120)+")":"")+". If the datasheet covers a whole series or several variants, report only the values that apply to the requested part (its own table row or ordering code); never report a series-wide range as this part value.":"");
   const user="Fields:\n"+JSON.stringify(fields)+"\nPDF page text:\n"+JSON.stringify(pages)+"\nReturn JSON only: {results:[{parameter_key,min,typ,max,unit,test_condition,page,evidence,confidence}],notes:[]}. Include only found fields.";
   log("ai_request_started",{model:MODEL,fieldCount:fields.length,pageCount:pages.length,totalCharacters});
   const salvageParse=text=>{
    const t=String(text||"");
    const results=[];
    const kre=/parameter_key["']?\s*:\s*["']([a-zA-Z0-9_]+)["']/g;let m;
    const grab=(seg,k)=>{const mm=seg.match(new RegExp("[\"']"+k+"[\"']\\s*:\\s*(\"[^\"]*\"|'[^']*'|[-\\d.]+|null)"));if(!mm)return null;const v=mm[1];if(v==="null")return null;if(v.startsWith("\"")||v.startsWith("'"))return v.slice(1,-1);const n=parseFloat(v);return isNaN(n)?v:n};
    while((m=kre.exec(t))){const seg=t.slice(m.index,m.index+700);results.push({parameter_key:m[1],min:grab(seg,"min"),typ:grab(seg,"typ"),max:grab(seg,"max"),unit:grab(seg,"unit"),test_condition:grab(seg,"test_condition"),page:grab(seg,"page"),evidence:grab(seg,"evidence"),confidence:grab(seg,"confidence")})}
    return results.length?{results}:null;
   };
   const parseRaw=rw=>{
    if(rw&&typeof rw==="object")return rw;
    const t=String(rw||"");
    const s=t.indexOf("{"),e=t.lastIndexOf("}");
    if(s>=0&&e>s){try{const o=JSON.parse(t.slice(s,e+1));if(o&&Array.isArray(o.results)&&o.results.length&&o.results.some(x=>x&&typeof x.parameter_key==="string"&&!x.parameter_key.includes(",")))return o}catch(err){}}
    return salvageParse(t);
   };
   const runOnce=async(temp,strict)=>{
    const a=await env.AI.run(MODEL,{messages:[{role:"system",content:system+(strict?" Return strict JSON only: double quotes for every key and string, no trailing commas, no commentary.":"")},{role:"user",content:user}],max_tokens:6000,temperature:temp});
    const rw=typeof a==="string"?a:(a.response||a.result||"");
    return parseRaw(rw);
   };
   const allow=new Map(p.fields.map(f=>[f[0],f]));
   const KEY_ALIAS={outputvoltage:"vout",outputcurrent:"iout",inputvoltage:"vin",inputvoltagerange:"vin",dropoutvoltage:"vdrop",quiescentcurrent:"iq",powersupplyrejectionratio:"psrr",lineregulation:"line_reg",loadregulation:"load_reg",operatingtemperaturerange:"t_range",operatingtemperature:"t_range",drainsourcevoltage:"vds",gatesourcevoltage:"vgs",gatethresholdvoltage:"vgs_th",continuousdraincurrent:"id",draincurrent:"id",onstatedrainsourceresistance:"rds_on",drainsourceonstateresistance:"rds_on",totalgatecharge:"qg",inputcapacitance:"ciss",outputcapacitance:"coss",reversetransfercapacitance:"crss",thermalresistance:"rth_ja",supplyvoltagerange:"vcc",supplyvoltage:"vcc",gainbandwidthproduct:"gbw",slewrate:"sr",inputoffsetvoltage:"vos",inputbiascurrent:"ib",commonmoderejectionratio:"cmrr",inputvoltagenoise:"noise",maximumrecurrentpeakreversevoltage:"vr",averageforwardcurrent:"if",nonrepetitivepeakforwardsurgecurrent:"ifsm",nominalresistance:"res",ratedvoltage:"vr"};const normKey=k=>{const s=String(k||"").toLowerCase().replace(/[^a-z0-9]/g,"");for(const f of p.fields){if(f[0].replace(/_/g,"")===s)return f[0]}for(const f of p.fields){if(f[1].toLowerCase().replace(/[^a-z0-9]/g,"")===s)return f[0]}return KEY_ALIAS[s]&&allow.has(KEY_ALIAS[s])?KEY_ALIAS[s]:null};
   let out=await runOnce(0.1,false);
   const mappable=o=>{if(!o||!Array.isArray(o.results)||!o.results.length)return false;return o.results.some(x=>x&&normKey(x.parameter_key))};
   if(!mappable(out)){log("ai_empty_or_invalid_retry",{firstInvalid:!out});out=(await runOnce(0.3,true))||out}
   if(!mappable(out)){log("ai_empty_second_retry",{});out=(await runOnce(0.5,true))||out}
   if(!out)return reply({error:"AI response was not valid JSON.",diagnosticId,diagnostics:{parser:b.parser||"unknown",pages:pages.length,totalCharacters}},502);
   const rawResults=Array.isArray(out?.results)?out.results:[];
   const results=rawResults.map(x=>{const nk=normKey(x.parameter_key);return nk?{...x,parameter_key:nk}:null}).filter(Boolean).map(x=>{const f=allow.get(x.parameter_key);let page=pages.find(y=>y.page===Number(x.page)),match=!!(page&&x.evidence&&clean(page.text).includes(clean(x.evidence)));if(!match&&x.evidence){const alt=pages.find(y=>clean(y.text).includes(clean(x.evidence)));if(alt){page=alt;match=true}}const cleanNum=(v,u)=>{if(v==null)return [null,u];if(typeof v==="number")return [v,u];const s=String(v).trim();const m=s.match(/^(-?[\d.]+)\s*([a-zA-ZµΩ%\/°][a-zA-ZµΩ%\/° ]*)?$/);if(!m)return [null,u];const nv=parseFloat(m[1]);let un=(m[2]||"").trim().replace(/\s+/g," ");if(un){const pp=un.split(" ");if(pp.length>1&&pp.every(t=>t===pp[0]))un=pp[0];return [nv,un]}return [nv,u]};
   const dedupUnit=u=>{const pp=String(u||"").trim().split(/\s+/);return pp.length>1&&pp.every(t=>t===pp[0])?pp[0]:(u||"")};
   const [cMin,uMin]=cleanNum(x.min,x.unit||f[2]);const [cTyp,uTyp]=cleanNum(x.typ,x.unit||f[2]);const [cMax,uMax]=cleanNum(x.max,x.unit||f[2]);const cUnit=dedupUnit(uTyp||uMin||uMax||f[2]);
   return {parameter_key:x.parameter_key,variant:x.variant||null,parameter:f[1],min:cMin,typ:cTyp,max:cMax,unit:cUnit,test_condition:x.test_condition||null,page:page?page.page:(Number(x.page)||null),evidence:x.evidence||"",confidence:["high","medium","low"].includes(x.confidence)?x.confidence:"low",evidence_match:match}});
   let finalResults;
   if(b.mpn||b.selectFor){const groups=new Map();for(const r of results){if(!groups.has(r.parameter_key))groups.set(r.parameter_key,[]);groups.get(r.parameter_key).push(r)}const hintS=String(b.variantHint||"");const vtok=(hintS.match(/\d+\.\d+/)||[])[0]||null;const mpnU=String(b.selectFor||b.mpn).toUpperCase();const pick=g=>{if(g.length===1)return g[0];const scored=g.map(r=>{const v=String(r.variant||"").toUpperCase();let s=0;if(vtok&&v.includes(vtok))s+=4;if(v&&mpnU.includes(v))s+=3;if(r.evidence_match)s+=1;return{r,s}});scored.sort((a,b2)=>b2.s-a.s);return scored[0].r};finalResults=[...groups.values()].map(pick)}
   else{const deduped=[],seen=new Map();for(const r of results){const prev=seen.get(r.parameter_key);if(!prev){seen.set(r.parameter_key,r);deduped.push(r)}else if(!prev.evidence_match&&r.evidence_match){deduped[deduped.indexOf(prev)]=r;seen.set(r.parameter_key,r)}}finalResults=deduped}
   const vtokO=(String(b.variantHint||"").match(/\d+\.\d+/)||[])[0];
   if(b.category==="ldo"&&vtokO&&(b.selectFor||b.mpn)){const famO=(String(b.selectFor||b.mpn).toUpperCase().match(/^[A-Z]+\d+/)||[])[0]||"";const labelO=famO+"-"+vtokO;let hitO=null;const labRe=new RegExp(famO+"[A-Z]?-"+vtokO.replace(".","\\.")+"(?![0-9])");
   for(const pg of pages){for(const line of String(pg.text).split("\n")){if(labRe.test(line.toUpperCase())){const nums=(line.match(/-?\d+\.\d+/g)||[]).map(Number);const vi=nums.indexOf(parseFloat(vtokO));if(vi>=1&&nums.length>=vi+2){const mn=nums[vi-1],mx=nums[vi+1];if(mn<=parseFloat(vtokO)&&mx>=parseFloat(vtokO)&&(mx-mn)<=0.15*parseFloat(vtokO)){hitO={min:mn,typ:parseFloat(vtokO),max:mx,page:pg.page,line:line.trim()};break}}}}if(hitO)break}
   if(!hitO){const tgtO=String(b.selectFor||b.mpn).toUpperCase();for(const pg of pages){for(const line of String(pg.text).split("\n")){if(line.toUpperCase().includes(tgtO)){const nums=(line.match(/-?\d+\.\d+/g)||[]).map(Number);if(nums.includes(parseFloat(vtokO))){hitO={min:null,typ:parseFloat(vtokO),max:null,page:pg.page,line:line.trim()};break}}}if(hitO)break}}
   if(hitO){const vr={parameter_key:"vout",variant:labelO,parameter:"Output Voltage",min:hitO.min,typ:hitO.typ,max:hitO.max,unit:"V",test_condition:null,page:hitO.page,evidence:hitO.line.slice(0,300),confidence:"high",evidence_match:true};const ix=finalResults.findIndex(r=>r.parameter_key==="vout");if(ix>=0)finalResults[ix]=vr;else finalResults.push(vr)}}
   const found=new Set(finalResults.map(x=>x.parameter_key)),missing=p.fields.filter(f=>f[3]&&!found.has(f[0])).map(f=>({key:f[0],parameter:f[1]}));
   const diagnostics={diagnosticId,parser:b.parser||"unknown",pages:pages.length,nonEmptyPages,totalCharacters,model:MODEL,modelOutputKeys:out&&typeof out==="object"?Object.keys(out):[],modelResultCount:rawResults.length,acceptedResultCount:finalResults.length,rawKeys:rawResults.slice(0,40).map(x=>x.parameter_key)};
   log(results.length?"extraction_completed":"zero_parameters_returned",{...diagnostics,evidenceMatched:results.filter(x=>x.evidence_match).length,missingRequired:missing.length});
   return reply({category:b.category,category_label:p.label,model:MODEL,results:finalResults,missing_required:missing,stats:{extracted:finalResults.length,evidence_matched:finalResults.filter(x=>x.evidence_match).length,needs_review:finalResults.filter(x=>!x.evidence_match).length,required_missing:missing.length},notes:Array.isArray(out.notes)?out.notes.slice(0,5):[],diagnostics})
  }catch(e){log("extraction_failed",{errorName:e?.name||"Error",detail:String(e?.message||e),stack:String(e?.stack||"").slice(0,1000)});return reply({error:"Extraction failed.",detail:String(e?.message||e),diagnosticId},500)}
 } if(u.pathname==="/api/replace"&&req.method==="POST"){try{const b=await req.json(),p=P[b.category];if(!p||!Array.isArray(b.results)||!b.results.length)return reply({error:"Extract datasheet parameters first."},400);const facts=b.results.map(x=>({parameter:x.parameter,min:x.min,typ:x.typ,max:x.max,unit:x.unit,test_condition:x.test_condition,page:x.page,evidence:x.evidence,evidence_match:x.evidence_match}));const system="You are a conservative electronic component FAE replacement-screening assistant. Based on supplied original datasheet facts and the stated application only, propose a replacement screening plan. Never invent numeric tolerances or claim drop-in compatibility. Separate hard limits from application-dependent parameters. Do not treat a higher current rating as proof of thermal capability. Candidate MPNs are unverified research leads until exact Mouser lookup succeeds. For MOSFET: VDS must meet application transient requirement; RDS(on) compare max at same VGS and temperature; VGS(th) is not gate-drive voltage; ID depends on thermal conditions and SOA; Qg/capacitances/switching require driver and frequency review. For LDO: output voltage and tolerance, input range, dropout at required current, output current with thermal dissipation, stability and required output capacitor/ESR are critical. For op amps: supply range, input common-mode range, output swing/load, GBW, slew rate, offset, bias current and stability/load are application dependent. Grades A=closest fit with no known critical regression based on supplied facts; B=plausible with explicit design checks; C=may require circuit/layout changes or has incomplete evidence. These are screening grades, not approval. Return JSON only with category_search, original_summary, acceptance_criteria, missing_context, candidates, parameter_code_line, customer_email, disclaimer. acceptance_criteria items: parameter,original_value,importance,direction(min|max|overlap|application_dependent),grade_A,grade_B,grade_C,reason. candidates max 4 items: manufacturer,series,mpn,grade,why_similar,key_differences,must_verify. Do not output candidate if uncertain about exact real MPN. parameter_code_line: concise English parameter names and numeric limits only when justified, separated by Chinese semicolon; use ≥ and ≤. customer_email concise professional English and mention candidates only if later verified. If evidence insufficient, state no reliable recommendation.";const user="Category: "+p.label+"\nOriginal MPN: "+String(b.mpn||"")+"\nApplication context: "+String(b.context||"Not supplied")+"\nExtracted datasheet facts: "+JSON.stringify(facts);const ai=await env.AI.run(MODEL,{messages:[{role:"system",content:system},{role:"user",content:user}],response_format:{type:"json_object"},max_tokens:4000,temperature:0.1});const raw=typeof ai==="string"?ai:(ai.response||ai.result||"");let out;try{out=typeof raw==="string"?JSON.parse(raw):raw}catch{return reply({error:"Replacement analysis returned invalid JSON."},502)}const leads=Array.isArray(out.candidates)?out.candidates.slice(0,4):[];let verified=[];if(leads.length&&env.MOUSER){const upstream=await env.MOUSER.fetch(new Request("https://supplier-api.internal/api/mouser/batch",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({mpns:leads.map(x=>String(x.mpn||"").trim()).filter(Boolean)})}));const vd=await upstream.json().catch(()=>({}));const exact=(vd.results||[]).filter(x=>x.status==="MATCH"&&x.parts&&x.parts[0]);verified=exact.map(x=>{const lead=leads.find(c=>String(c.mpn||"").toUpperCase()===String(x.input||"").toUpperCase())||{};return {...lead,verified:true,product:x.parts[0]}})}const candidateMpnSet=new Set(verified.map(x=>String(x.mpn||"").toUpperCase()));out.candidates=verified;out.unverified_candidate_count=leads.length-verified.length;out.parameter_code_line=out.parameter_code_line||"";out.customer_email=verified.length?(out.customer_email||""):"No verified alternative MPN is available yet. We are checking the electrical requirements before making a recommendation.";out.disclaimer="AI screening only. Mouser exact-part lookup confirms catalogue identity and datasheet URL, not electrical equivalence. Verify manufacturer datasheets, operating conditions, package/pinout, thermal performance, SOA, stability and end-application behavior before substitution.";return reply({...out,original_mpn:b.mpn,verified_candidate_count:verified.length,screening_only:true})}catch(e){return reply({error:"Replacement analysis failed.",detail:String(e?.message||e)},500)}}
 if(u.pathname==="/api/digikey-test"&&req.method==="POST"){try{const b=await req.json();const cid=String(b.clientId||env.DIGIKEY_CLIENT_ID||"").trim(),sec=String(b.clientSecret||env.DIGIKEY_CLIENT_SECRET||"").trim(),mpn=String(b.mpn||"").trim();if(!cid||!sec||!mpn)return reply({error:"clientId, clientSecret and mpn are required."},400);const tr=await fetch("https://api.digikey.com/v1/oauth2/token",{method:"POST",headers:{"content-type":"application/x-www-form-urlencoded"},body:new URLSearchParams({client_id:cid,client_secret:sec,grant_type:"client_credentials"})});const tj=await tr.json().catch(()=>({}));if(!tr.ok||!tj.access_token)return reply({error:"DigiKey token request failed.",status:tr.status,detail:JSON.stringify(tj).slice(0,300)},502);const pr=await fetch("https://api.digikey.com/products/v4/search/keyword",{method:"POST",headers:{Authorization:"Bearer "+tj.access_token,"X-DIGIKEY-Client-Id":cid,"X-DIGIKEY-Locale-Site":"US","X-DIGIKEY-Locale-Language":"en","X-DIGIKEY-Locale-Currency":"USD","content-type":"application/json"},body:JSON.stringify({Keywords:mpn,Limit:5,Offset:0})});const pj=await pr.json().catch(()=>({}));if(!pr.ok)return reply({error:"DigiKey product lookup failed.",status:pr.status,detail:JSON.stringify(pj).slice(0,300)},502);const list=pj.Products||[];const prod=list.find(x=>(x.ManufacturerProductNumber||"").toUpperCase()===mpn.toUpperCase())||list[0];if(!prod)return reply({error:"Not found in DigiKey: "+mpn},404);const params=(prod.Parameters||[]).map(x=>({name:x.ParameterText||x.Parameter||"",value:x.ValueText||x.Value||""}));return reply({mpn:prod.ManufacturerProductNumber||mpn,manufacturer:(prod.Manufacturer&&prod.Manufacturer.Name)||"",description:(prod.Description&&prod.Description.ProductDescription)||"",datasheet:prod.DatasheetUrl||"",parameters:params})}catch(e){return reply({error:"DigiKey test failed.",detail:String(e&&e.message||e)},500)}}
 if(u.pathname==="/api/digikey-analyze"&&req.method==="POST"){try{
 const b=await req.json();const mpn=String(b.mpn||"").trim();if(!mpn)return reply({error:"mpn is required."},400);
 const cid=env.DIGIKEY_CLIENT_ID,sec=env.DIGIKEY_CLIENT_SECRET;if(!cid||!sec)return reply({error:"DigiKey credentials not configured."},500);
 let accessToken=DGK_TOKEN;
 if(!accessToken||Date.now()>DGK_TOKEN_EXP){const tr=await fetch("https://api.digikey.com/v1/oauth2/token",{method:"POST",headers:{"content-type":"application/x-www-form-urlencoded"},body:new URLSearchParams({client_id:cid,client_secret:sec,grant_type:"client_credentials"})});const tj=await tr.json().catch(()=>({}));if(!tr.ok||!tj.access_token)return reply({error:"DigiKey token request failed.",status:tr.status},502);accessToken=tj.access_token;DGK_TOKEN=accessToken;DGK_TOKEN_EXP=Date.now()+9*60*1000}
 const H={Authorization:"Bearer "+accessToken,"X-DIGIKEY-Client-Id":cid,"X-DIGIKEY-Locale-Site":"US","X-DIGIKEY-Locale-Language":"en","X-DIGIKEY-Locale-Currency":"USD","content-type":"application/json"};
 async function kw(body){const r=await fetch("https://api.digikey.com/products/v4/search/keyword",{method:"POST",headers:H,body:JSON.stringify(body)});const j=await r.json().catch(()=>({}));return{ok:r.ok,status:r.status,json:j,products:j.Products||[]}}
 const U=x=>String(x||"").toUpperCase();
 const idRes=await kw({Keywords:mpn,Limit:10,Offset:0});
 const list=idRes.products;
 const prod=list.find(x=>U(x.ManufacturerProductNumber)===U(mpn))||list.find(x=>{const c=U(x.ManufacturerProductNumber),q=U(mpn);return c.startsWith(q)&&/^(PBF|TR|BU|CT|T|R|NOPB)$/.test(c.slice(q.length))});
 if(!prod)return reply({error:"Not found in DigiKey: "+mpn,identity:"not-found"},404);
 const identity=U(prod.ManufacturerProductNumber)===U(mpn)?"exact":"suffix-variant";
 const rawParams=prod.Parameters||[];
 const params=rawParams.map(x=>({name:x.ParameterText||"",value:x.ValueText||""}));
 const base={};params.forEach(x=>base[x.name]=x.value);
 const desc=(prod.Description&&prod.Description.DetailedDescription)||(prod.Description&&prod.Description.ProductDescription)||"";
 const path=[];let node=prod.Category||null;
 while(node){path.push({id:node.CategoryId??node.Id??null,name:node.Name||""});const kids=node.ChildCategories||node.Children||[];node=kids[0]||null}
 const leaf=path[path.length-1]||{id:null,name:""};
 const type=base["Output Configuration"]?"ldo":base["FET Type"]?"mosfet":base["Number of Circuits"]?"opamp":"generic";
 const num=x=>{const m=String(x||"").replace(/,/g,"").match(/[-+]?\d+(?:\.\d+)?/);return m?parseFloat(m[0]):null};
 const scaled=(x,kind)=>{let v=num(x);if(v===null)return null;const t=String(x||"");
  if(kind==="current"){if(/µA|uA/.test(t))v/=1e6;else if(/mA/.test(t))v/=1000}
  if(kind==="freq"){if(/kHz/.test(t))v/=1000;else if(/GHz/.test(t))v*=1000}
  if(kind==="bias"){if(/nA/.test(t))v*=1000;else if(/µA|uA/.test(t))v*=1e6}
  return v};
 const pkgOf=p=>p["Supplier Device Package"]||p["Package / Case"]||"";
 const normPkg=x=>U(x).trim().replace(/\s+/g," ").replace(/^TO-220-3$/,"TO-220").replace(/^SOT-223-4$/,"SOT-223");
 const pinCount=x=>{const t=U(x);const m=t.match(/(\d+)\s*-?\s*PIN/)||t.match(/-(\d+)L$/)||t.match(/^(\d+)-/);return m?parseInt(m[1]):null};
 const outV=p=>num(p["Voltage - Output (Max)"])||num(p["Voltage - Output (Min/Fixed)"]);

 const RULE_DEFS={
  ldo:[["Output Configuration","core","equal","same polarity"],["Voltage - Output (Min/Fixed)","core","near","within max(0.1V, 3%)"],["Current - Output","core","at_least","not lower; below 50% reject"],["Voltage - Input (Max)","core","at_least","not lower"],["Voltage - Dropout (Typical)","core","at_most","not higher at same test current; condition unknown = unknown"],["Current - Quiescent (Iq)","secondary","at_most","downgrade if >10x"],["Operating Temperature","secondary","near","narrower range downgrades"]],
  mosfet:[["FET Type","core","equal","same polarity"],["Drain to Source Voltage (Vdss)","core","at_least","not lower; below 50% reject"],["Current - Continuous Drain (Id) @ 25°C","core","at_least","not lower; below 50% reject"],["Vgs(th) (Max) @ Id","core","at_most","logic-level original requires candidate <=2.5V"],["Rds On (Max) @ Id, Vgs","core","at_most","not higher"],["Gate Charge (Qg) @ Vgs","secondary","at_most","lower preferred"]],
  opamp:[["Number of Circuits","core","equal","same channel count"],["Voltage - Supply Span (Max)","core","at_least","not lower; below 80% reject"],["Voltage - Supply Span (Min)","core","at_most","not higher"],["Gain Bandwidth Product","core","at_least","not lower; below 50% reject"],["Current - Input Bias","core","at_most","pA-class original must not become nA-class"],["Voltage - Input Offset","secondary","at_most","higher downgrades"],["Operating Temperature","secondary","near","narrower range downgrades"],["Amplifier Type","secondary","equal","different input type downgrades"]]
 };
 function allowedText(name,dir,note){
  const v=base[name]; if(v===undefined) return note;
  const n=num(v);
  if(name.includes("Output (Min")&&n!==null){const t=Math.max(0.1,0.03*Math.abs(n));return (n-t).toFixed(3)+"V to "+(n+t).toFixed(3)+"V"}
  if(dir==="at_least")return ">= "+v;
  if(dir==="at_most")return "<= "+v;
  if(dir==="equal")return "= "+v;
  return note+" (original: "+v+")";
 }

 function inferRule(name,value){
  const n=String(name||"").toLowerCase();
  let direction="near",importance="secondary";
  if(/package|mounting|filter type|technology|polarity|configuration|number of|dielectric|material|interface|protocol|type$/.test(n))direction="equal";
  else if(/dcr|dc resistance|esr|height|thickness|leakage|quiescent|input offset|input bias|dropout|rds|thermal resistance/.test(n))direction="at_most";
  else if(/current rating|voltage rating|rated voltage|voltage.*rated|rated.*voltage|breakdown|power rating|voltage.*\(max\)|current.*\(max\)|supply.*\(max\)|gain bandwidth|saturation current/.test(n))direction="at_least";
  else if(/impedance|capacitance|inductance|resistance|frequency|tolerance|temperature/.test(n))direction="near";
  if(/impedance|capacitance|inductance|resistance|frequency|current rating|voltage rating|rated|dcr|esr|filter type|number of|package|temperature|breakdown|power rating/.test(n))importance="core";
  if(/mounting|height|size|dimension|ratings|features/.test(n))importance="secondary";
  let allowed;
  if(/temperature/.test(n))allowed="wider/equal: "+value;
  else if(direction==="equal")allowed="= "+value;
  else if(direction==="at_least")allowed=">= "+value;
  else if(direction==="at_most")allowed="<= "+value;
  else allowed="near "+value;
  return{direction,importance,allowed};
 }
 async function buildRules(){
  if(RULE_DEFS[type]){
   const rules=RULE_DEFS[type].filter(r=>base[r[0]]!==undefined).map(r=>({parameter:r[0],importance:r[1],direction:r[2],original:base[r[0]],allowed:allowedText(r[0],r[2],r[3]),unknownHandling:r[1]==="core"?"unknown downgrades":"unknown noted"}));
   rules.push({parameter:"Supplier Device Package",importance:"core",direction:"equal",original:pkgOf(base),allowed:"exact package preferred; different package downgrades",unknownHandling:"unknown downgrades"});
   return{source:"preset",type,rules};
  }
  const cacheKey=path.map(x=>x.name).join("/");
  if(DGK_RULE_CACHE[cacheKey])return DGK_RULE_CACHE[cacheKey];
  try{
   const ai=await env.AI.run(MODEL,{messages:[{role:"system",content:"You are a senior FAE. From the DigiKey parameter list of ONE component, propose replacement screening rules. Return JSON only: {rules:[{parameter,importance,direction,allowed,unknownHandling}]}. parameter must exactly match a supplied name. importance core or secondary, at most 6 core and 5 secondary. direction equal, at_least, at_most or near. allowed is a short human range relative to the original value. Do not invent parameters."},{role:"user",content:"Category: "+cacheKey+"\nPart: "+prod.ManufacturerProductNumber+"\nParameters:\n"+JSON.stringify(params)}],response_format:{type:"json_object"},max_tokens:1200,temperature:0.1});
   const raw=typeof ai==="string"?ai:(ai.response||ai.result||"");
   const out=typeof raw==="string"?JSON.parse(raw):raw;
   const names=new Set(params.map(x=>x.name));
   const rules=(out.rules||[]).filter(r=>r&&names.has(r.parameter)).slice(0,11).map(r=>{const inf=inferRule(r.parameter,base[r.parameter]);const dir=["equal","at_least","at_most","near"].includes(r.direction)?r.direction:inf.direction;const vague=!r.allowed||/compare with original/i.test(r.allowed);return{parameter:r.parameter,importance:r.importance==="core"?"core":inf.importance,direction:dir,original:base[r.parameter],allowed:vague?inf.allowed:String(r.allowed),unknownHandling:String(r.unknownHandling||"unknown downgrades")}});
   if(rules.length){const res={source:"ai-suggested",type,rules};DGK_RULE_CACHE[cacheKey]=res;return res}
  }catch(e){}
  return{source:"generic",type,rules:params.slice(0,10).map(x=>{const inf=inferRule(x.name,x.value);return{parameter:x.name,importance:inf.importance,direction:inf.direction,original:x.value,allowed:inf.allowed,unknownHandling:inf.importance==="core"?"unknown downgrades":"unknown noted"}})};
 }
 const ruleSet=await buildRules();

 function priceOf(prod){
  try{
   const vars=prod.ProductVariations||prod.Variations||[];
   let best=null;
   for(const v of vars){
    const tiers=v.StandardPricing||v.Pricing||[];
    for(const t of tiers){
     const up=Number(t.UnitPrice),bq=Number(t.BreakQuantity||1);
     if(!isFinite(up)||up<=0)continue;
     const cand={unitPrice:up,breakQuantity:isFinite(bq)&&bq>0?bq:1,currency:"USD"};
     if(!best||cand.breakQuantity<best.breakQuantity||(cand.breakQuantity===best.breakQuantity&&cand.unitPrice<best.unitPrice))best=cand;
    }
    if(best&&best.breakQuantity===1)break;
   }
   if(best)return best;
   const up=Number(prod.UnitPrice);
   if(isFinite(up)&&up>0)return{unitPrice:up,breakQuantity:1,currency:"USD"};
  }catch(e){}
  return null;
 }
 function evaluate(c){
  const cp={};(c.Parameters||[]).forEach(x=>cp[x.ParameterText]=x.ValueText);
  const hard=[],down=[];let score=82;
  const skip=new Set(["Mounting Type","Package / Case","Supplier Device Package","Features","Applications","Ratings","Standard Package","Part Status","Base Product Number"]);
  const keys=params.map(x=>x.name).filter(n=>!skip.has(n));let match=0,diff=0;
  keys.forEach(k=>{if(cp[k]!==undefined){if(cp[k]===base[k])match++;else diff++}});
  score+=match*0.8-diff*0.5;
  if(type==="ldo"){
   if(cp["Output Configuration"]!==base["Output Configuration"])hard.push("output polarity differs");
   const ov=outV(base),cv=outV(cp);if(ov===null||cv===null||Math.abs(ov-cv)>Math.max(0.1,0.03*Math.abs(ov)))hard.push("output voltage differs");
   const oi=scaled(base["Current - Output"],"current"),ci=scaled(cp["Current - Output"],"current");
   if(oi&&ci){if(ci<0.5*oi)hard.push("output current below 50%");else if(ci<oi){down.push("lower output current");score-=12*(1-ci/oi)}else score+=Math.min(6,4*(ci/oi-1)) }
   const ovIn=num(base["Voltage - Input (Max)"]),cvIn=num(cp["Voltage - Input (Max)"]);
   if(ovIn&&cvIn&&cvIn<ovIn){down.push("lower max input voltage");score-=6}
   const oq=scaled(base["Current - Quiescent (Iq)"],"current"),cq=scaled(cp["Current - Quiescent (Iq)"],"current");
   if(oq&&cq&&cq>10*oq){down.push("much higher quiescent current");score-=8}
   const od=num(base["Voltage - Dropout (Typical)"]),cd=num(cp["Voltage - Dropout (Typical)"]);
   if(od!==null&&cd===null){down.push("dropout unknown");score-=4}else if(od!==null&&cd!==null&&cd>od){down.push("higher dropout (test current unknown, verify at same current)");score-=6}
   if(/0°C/.test(cp["Operating Temperature"]||"")&&/-40°C/.test(base["Operating Temperature"]||"")){down.push("narrower temperature range");score-=5}
  }else if(type==="mosfet"){
   if(cp["FET Type"]!==base["FET Type"])hard.push("FET polarity differs");
   const ov=num(base["Drain to Source Voltage (Vdss)"]),cv=num(cp["Drain to Source Voltage (Vdss)"]);
   if(ov&&cv){if(cv<0.5*ov)hard.push("Vdss below 50%");else if(cv<ov){down.push("lower Vdss");score-=8}else score+=Math.min(6,(cv/ov-1)*8)}
   const oi=scaled(base["Current - Continuous Drain (Id) @ 25°C"],"current"),ci=scaled(cp["Current - Continuous Drain (Id) @ 25°C"],"current");
   if(oi&&ci){if(ci<0.5*oi)hard.push("drain current below 50%");else if(ci<oi){down.push("lower drain current");score-=12*(1-ci/oi)}else score+=Math.min(6,3*(ci/oi-1)) }
   const ot=num(base["Vgs(th) (Max) @ Id"]),ct=num(cp["Vgs(th) (Max) @ Id"]);
   if(ot!==null&&ot<=2.5&&(ct===null||ct>2.5))hard.push("not logic-level compatible");
   if(ot!==null&&ct!==null&&ct>ot&&!(ot<=2.5&&ct>2.5)){down.push("higher Vgs(th)");score-=4}
   const orr=num(base["Rds On (Max) @ Id, Vgs"]),crr=num(cp["Rds On (Max) @ Id, Vgs"]);
   if(/mOhm/.test(base["Rds On (Max) @ Id, Vgs"]||"")&&/mOhm/.test(cp["Rds On (Max) @ Id, Vgs"]||"")&&orr&&crr){if(crr>1.25*orr){down.push("higher Rds(on)");score-=8}else if(crr<orr)score+=4}
  }else if(type==="opamp"){
   if(cp["Number of Circuits"]!==base["Number of Circuits"])hard.push("channel count differs");
   const ov=num(base["Voltage - Supply Span (Max)"]),cv=num(cp["Voltage - Supply Span (Max)"]);
   if(ov&&cv){if(cv<0.8*ov)hard.push("supply voltage range too low");else if(cv<ov){down.push("lower max supply voltage");score-=5}}
   const og=scaled(base["Gain Bandwidth Product"],"freq"),cg=scaled(cp["Gain Bandwidth Product"],"freq");
   if(og&&cg){if(cg<0.5*og)hard.push("GBW below 50%");else if(cg<og){down.push("lower GBW");score-=6}else score+=Math.min(6,(cg/og-1)*4)}
   const omin=num(base["Voltage - Supply Span (Min)"]),cmin=num(cp["Voltage - Supply Span (Min)"]);
   if(omin!==null&&cmin!==null){if(cmin>omin+2)hard.push("minimum supply voltage too high");else if(cmin>omin){down.push("higher minimum supply voltage");score-=5}}
   if(base["Amplifier Type"]&&cp["Amplifier Type"]&&base["Amplifier Type"]!==cp["Amplifier Type"]){down.push("amplifier input type differs");score-=6}
   const ob=scaled(base["Current - Input Bias"],"bias"),cb=scaled(cp["Current - Input Bias"],"bias");
   if(ob!==null&&cb!==null&&ob<=10&&cb>1000)hard.push("input bias current orders of magnitude worse");
   else if(ob&&cb&&cb>100*ob){down.push("higher input bias current");score-=6}
   const oo=num(base["Voltage - Input Offset"]),co=num(cp["Voltage - Input Offset"]);
   if(oo!==null&&co!==null&&co>oo){down.push("higher input offset voltage");score-=4}
   if(/0°C/.test(cp["Operating Temperature"]||"")&&/-40°C/.test(base["Operating Temperature"]||"")){down.push("narrower temperature range");score-=5}
  }
  const op=pkgOf(base),cpkg=pkgOf(cp),packageDifferent=normPkg(op)!==normPkg(cpkg);
  if(packageDifferent){const opn=pinCount(op),cpn=pinCount(cpkg);down.push("package differs: "+op+" -> "+cpkg+(opn&&cpn&&opn!==cpn?" (pin count "+opn+" vs "+cpn+")":""));score-=15}
  if(keys.length&&match/keys.length<1/3){down.push("few parameters match ("+match+"/"+keys.length+")");score-=6}
  let corePass=0,coreFail=0,coreUnknown=0,coreBetter=0;
  for(const r of ruleSet.rules.filter(x=>x.importance==="core"&&x.parameter!=="Supplier Device Package")){
   const cv2=cp[r.parameter];
   if(cv2===undefined){coreUnknown++;continue}
   if(cv2===base[r.parameter]){corePass++;continue}
   const on=num(base[r.parameter]),cn=num(cv2);
   if(on===null||cn===null){if(r.direction==="equal")coreFail++;else coreUnknown++;continue}
   const ok=r.direction==="at_least"?cn>=on:r.direction==="at_most"?cn<=on:r.direction==="near"?Math.abs(cn-on)<=Math.max(0.1,(/output/i.test(r.parameter)?0.03:0.10)*Math.abs(on)):cn===on;
   if(ok){corePass++;if((r.direction==="at_least"&&cn>on)||(r.direction==="at_most"&&cn<on))coreBetter++}else coreFail++;
  }
  score=Math.max(0,Math.min(98,Math.round(score)));
  const downNonPkg=down.filter(x=>!x.startsWith("package differs"));
  const grade=hard.length?"Not a replacement":(packageDifferent&&!downNonPkg.length&&!coreFail)?"Package alternative":(down.length||coreFail||coreUnknown)?"Similar":coreBetter>0?"Upgraded":"Direct replacement";
  return{mpn:c.ManufacturerProductNumber,manufacturer:(c.Manufacturer&&c.Manufacturer.Name)||"",baseProduct:(c.BaseProductNumber&&c.BaseProductNumber.Name)||"",match,diff,total:keys.length,grade,gradeLabel:grade,score,package:cpkg,packageDifferent,reasons:[...hard,...down],hardReasons:hard,downReasons:down,corePass,coreFail,coreUnknown,coreBetter,price:priceOf(c),datasheet:c.DatasheetUrl||"",parameters:Object.entries(cp).map(([name,value])=>({name,value}))};
 }
 const filterOptions=leaf.id?{CategoryFilter:[{Id:String(leaf.id)}]}:undefined;
 const family=(U(mpn).match(/\d{3,4}/)||[])[0]||"";
 const specQuery=type==="ldo"?`Linear Voltage Regulator ${outV(base)||""}V ${base["Current - Output"]||""} ${pkgOf(base)}`:type==="mosfet"?`${base["FET Type"]||""} MOSFET ${base["Drain to Source Voltage (Vdss)"]||""} ${base["Current - Continuous Drain (Id) @ 25°C"]||""} ${pkgOf(base)}`:type==="opamp"?`${base["Number of Circuits"]||""} Circuit Amplifier ${base["Gain Bandwidth Product"]||""} ${pkgOf(base)}`:desc;
 const queries=[...new Set([specQuery,family?`${family} ${leaf.name}`:"",`${leaf.name} ${pkgOf(base)}`,desc].map(x=>String(x||"").trim()).filter(Boolean))].slice(0,4);
 const pool=new Map();let searchCalls=1+queries.length;
 const results=await Promise.all(queries.map(q=>kw({Keywords:q,Limit:50,Offset:0,...(filterOptions?{FilterOptionsRequest:filterOptions}:{})})));
 for(const res of results)for(const c of res.products){const cm=U(c.ManufacturerProductNumber);if(cm&&cm!==U(prod.ManufacturerProductNumber)&&cm!==U(mpn)&&!pool.has(cm))pool.set(cm,c)}
 const originalBase=U(prod.BaseProductNumber&&prod.BaseProductNumber.Name);
 const originalMaker=U(prod.Manufacturer&&prod.Manufacturer.Name);
 const gradeRank=g=>g==="Direct replacement"?0:g==="Upgraded"?1:g==="Package alternative"?2:g==="Similar"?3:4;
 const ranked=[...pool.values()].map(evaluate).sort((a,b)=>gradeRank(a.grade)-gradeRank(b.grade)||(U(a.baseProduct)===originalBase)-(U(b.baseProduct)===originalBase)||a.packageDifferent-b.packageDifferent||b.score-a.score||b.match-a.match);
 const deduped=[];const seenBase=new Set();
 for(const c of ranked){const key=U(c.baseProduct)||U(c.mpn).replace(/[^A-Z0-9]/g,"").slice(0,10);if(seenBase.has(key))continue;seenBase.add(key);deduped.push(c)}
 const cands=[];const makerCount={};
 for(const c of deduped){if(cands.length>=8)break;if(c.grade==="Not a replacement")continue;const maker=U(c.manufacturer);if((makerCount[maker]||0)>=3)continue;makerCount[maker]=(makerCount[maker]||0)+1;cands.push(c)}
 if(cands.length<8)for(const c of deduped){if(cands.length>=8)break;if(!cands.includes(c))cands.push(c)}
 const evaluated=deduped;
 return reply({mpn:prod.ManufacturerProductNumber,manufacturer:(prod.Manufacturer&&prod.Manufacturer.Name)||"",description:desc,category:leaf.name,categoryPath:path.map(x=>x.name),identity,datasheet:prod.DatasheetUrl||"",package:pkgOf(base),price:priceOf(prod),rules:ruleSet,parameters:params,candidates:cands,poolSize:pool.size,rejectedCount:evaluated.filter(x=>x.grade==="Not a replacement").length,searchCalls,recallQueries:queries,poolCandidates:evaluated.slice(0,30).map(c=>({mpn:c.mpn,grade:c.grade,score:c.score,baseProduct:c.baseProduct,manufacturer:c.manufacturer}))});
}catch(e){return reply({error:"DigiKey analyze failed.",detail:String(e&&e.message||e)},500)}}

 if(u.pathname==="/api/customer-reply"&&req.method==="POST"){try{
  const b=await req.json();
  const disclaimer="This recommendation is for reference only. Please validate the candidate in your actual circuit and against the manufacturer datasheet (including pinout, footprint and test conditions) before adopting it.";
  const facts={original:b.original||{},selected:Array.isArray(b.selected)?b.selected.slice(0,3):[],comparison:b.comparison||[]};
  const fallback=()=>{
   const lines=facts.selected.map(c=>"- "+c.mpn+" ("+(c.manufacturer||"")+") - "+(c.grade||"")+(c.packageDifferent?", package differs: "+c.package:", package: "+(c.package||"unknown"))+((c.reasons&&c.reasons.length)?"; notes: "+c.reasons.join("; "):""));
   return "Hello,\n\nFor "+(facts.original.mpn||"the original part")+", we screened the following possible alternative(s) from structured parameters:\n"+lines.join("\n")+"\n\nParameters marked unknown in the comparison still need confirmation.\n\n"+disclaimer+"\n\nBest regards";
  };
  try{
   const ai=await env.AI.run(MODEL,{messages:[{role:"system",content:"Write a short, professional customer email in English recommending ONLY the selected candidates, using ONLY the supplied comparison facts. Do not invent parameters, stock, price or compatibility. Mention differences and unknowns honestly. End the body with exactly this sentence: "+disclaimer},{role:"user",content:JSON.stringify(facts)}],max_tokens:900,temperature:0.2});
   let text=String(typeof ai==="string"?ai:(ai.response||ai.result||"")).trim();
   if(!text)throw new Error("empty");
   if(!text.includes("for reference only"))text+="\n\n"+disclaimer;
   return reply({reply:text,source:"ai"});
  }catch(e){return reply({reply:fallback(),source:"template"})}
 }catch(e){return reply({error:"Customer reply failed.",detail:String(e&&e.message||e)},500)}}
 if(u.pathname==="/api/health")return reply({ok:true,worker:"speclens-replacement-copilot",mouserBinding:!!env.MOUSER,aiBinding:!!env.AI,doclingConfigured:!!env.DOCLING_URL,pdfParserFallback:"PDF.js"});
 if(u.pathname==="/api/mouser-specs"&&req.method==="POST"){
  try{
   const body=await req.json();
   const target=new URL(body.url||"");
   if(target.protocol!=="https:"||!/^([a-z0-9-]+\.)*mouser\.[a-z.]+$/i.test(target.hostname))return reply({error:"Only Mouser product pages are supported."},400);
   const r=await fetch(target.toString(),{headers:{"User-Agent":"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36","Accept":"text/html,application/xhtml+xml","Accept-Language":"en-US,en;q=0.9"}});
   if(!r.ok)return reply({error:"Mouser product page returned "+r.status+"."},502);
   const html=await r.text();
   const clean=s=>s.replace(/<[^>]+>/g," ").replace(/&nbsp;/gi," ").replace(/&amp;/gi,"&").replace(/&deg;/gi,"°").replace(/&#0*176;/g,"°").replace(/\s+/g," ").trim();
   const seen=new Set();const specs=[];
   const trRe=/<tr[^>]*>([\s\S]*?)<\/tr>/gi;let m;
   while((m=trRe.exec(html))&&specs.length<80){
    const cells=[...m[1].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/gi)].map(x=>clean(x[1]));
    if(cells.length>=2&&cells[0]&&cells[1]&&cells[0].length<=90&&cells[1].length<=90&&/:$/.test(cells[0])){
     const name=cells[0].replace(/:$/,"");
     if(!seen.has(name)){seen.add(name);specs.push({name,value:cells[1]})}
    }
   }
   if(!specs.length)return reply({error:"No specification table found on the Mouser product page."},422);
   return reply({specs});
  }catch(e){return reply({error:"Could not read the Mouser product page: "+e.message},502)}
 }

 if(u.pathname==="/api/keyparams"&&req.method==="POST"){
  try{
   const b=await req.json(),p=P[b.category];
   if(!p||!Array.isArray(b.results)||!b.results.length)return reply({error:"Extract datasheet parameters first."},400);
   const facts=b.results.map(x=>({parameter_key:x.parameter_key,parameter:x.parameter,typ:x.typ,max:x.max,min:x.min,unit:x.unit}));
   const system="You are a senior FAE defining the replacement acceptance criteria for ONE specific component, from its extracted datasheet parameters. Decide which parameters decide whether another part can replace it in a typical design. For each key parameter return: parameter (exact display name from the supplied list), importance (hard = a mismatch makes replacement unsafe or non-functional; secondary = affects grade only), direction (equal = must match within tolerance; at_least = candidate must be greater or equal; at_most = candidate must be less or equal), tolerance_pct (allowed deviation percent for equal, or slack percent for at_least/at_most), reason (one short sentence). Choose at most 5 hard and 4 secondary parameters. Only use parameters from the supplied list. Return JSON only: {key_params:[{parameter,importance,direction,tolerance_pct,reason}],notes:[]}.";
   const user="Category: "+p.label+"\nPart: "+String(b.mpn||"")+"\nExtracted parameters:\n"+JSON.stringify(facts);
   const ai=await env.AI.run(MODEL,{messages:[{role:"system",content:system},{role:"user",content:user}],response_format:{type:"json_object"},max_tokens:1500,temperature:0.1});
   const raw=typeof ai==="string"?ai:(ai.response||ai.result||"");
   let out;try{out=typeof raw==="string"?JSON.parse(raw):raw}catch(e){return reply({error:"Key parameter definition failed."},502)}
   if(out&&out.key_params&&!Array.isArray(out.key_params)&&typeof out.key_params==="object")out.key_params=Object.entries(out.key_params).map(([kk,vv])=>({...(vv||{}),parameter:(vv&&vv.parameter)||kk}));
   const byName=new Map();for(const x of b.results){byName.set(x.parameter,x);if(x.parameter_key)byName.set(x.parameter_key,x)}
   const seen=new Set(),cleaned=[];
   for(const k of (Array.isArray(out.key_params)?out.key_params:[])){
    if(!k||!byName.has(k.parameter))continue;
    const disp=byName.get(k.parameter).parameter;
    if(seen.has(disp))continue;
    seen.add(disp);
    let tol=Number(k.tolerance_pct);if(!isFinite(tol))tol=2;tol=Math.min(20,Math.max(0.5,tol));
    cleaned.push({parameter:disp,importance:k.importance==="hard"?"hard":"secondary",direction:["equal","at_least","at_most"].includes(k.direction)?k.direction:"equal",tolerance_pct:tol,reason:String(k.reason||"").slice(0,160)});
   }
   if(!cleaned.length){
    const ai2=await env.AI.run(MODEL,{messages:[{role:"system",content:system},{role:"user",content:user+"\nUse the exact display names, for example \"Output Voltage\"."}],response_format:{type:"json_object"},max_tokens:1500,temperature:0.3});
    const raw2=typeof ai2==="string"?ai2:(ai2.response||ai2.result||"");
    try{const out2=typeof raw2==="string"?JSON.parse(raw2):raw2;if(out2&&out2.key_params&&!Array.isArray(out2.key_params)&&typeof out2.key_params==="object")out2.key_params=Object.entries(out2.key_params).map(([kk,vv])=>({...(vv||{}),parameter:(vv&&vv.parameter)||kk}));for(const k of (Array.isArray(out2.key_params)?out2.key_params:[])){if(!k||!byName.has(k.parameter))continue;const disp=byName.get(k.parameter).parameter;if(seen.has(disp))continue;seen.add(disp);let tol2=Number(k.tolerance_pct);if(!isFinite(tol2))tol2=2;tol2=Math.min(20,Math.max(0.5,tol2));cleaned.push({parameter:disp,importance:k.importance==="hard"?"hard":"secondary",direction:["equal","at_least","at_most"].includes(k.direction)?k.direction:"equal",tolerance_pct:tol2,reason:String(k.reason||"").slice(0,160)})}}catch(e){}
   }
   const floors={ldo:[["Output Voltage","equal"]],mosfet:[["Drain\u2013Source Voltage","at_least"]],opamp:[],diode:[["Reverse Voltage","at_least"],["Forward Current","at_least"]],bjt:[["Collector–Emitter Voltage","at_least"],["Collector Current","at_least"]],resistor:[["Resistance","equal"],["Power Rating","at_least"]],inductor:[["Inductance","equal"],["Rated Current","at_least"]],crystal:[["Frequency","equal"]],led:[["Forward Current","at_least"]],tvs:[["Working Voltage","equal"]],ferrite:[["Impedance","equal"]],fuse:[["Current Rating","equal"],["Voltage Rating","at_least"]],thermistor:[["Resistance at 25°C","equal"],["B-Value","equal"]]};
   for(const fl of (floors[b.category]||[])){
    const ex=cleaned.find(x=>x.parameter===fl[0]);
    if(ex){ex.importance="hard";ex.direction=fl[1]}
    else if(byName.has(fl[0]))cleaned.unshift({parameter:fl[0],importance:"hard",direction:fl[1],tolerance_pct:fl[0]==="Output Voltage"?2:0.5,reason:"Category identity parameter (safety floor)."});
   }
   const hard=cleaned.filter(x=>x.importance==="hard").slice(0,5),sec=cleaned.filter(x=>x.importance!=="hard").slice(0,4);
   return reply({key_params:[...hard,...sec],source:"ai-defined with deterministic floors",mpn:b.mpn||"",diag:{modelCount:(Array.isArray(out.key_params)?out.key_params.length:0),acceptedCount:cleaned.length,topKeys:out&&typeof out==="object"?Object.keys(out):[],rawPreview:String(raw).slice(0,300)}});
  }catch(e){return reply({error:"Key parameter definition failed.",detail:String(e?.message||e)},500)}
 }
 if(u.pathname==="/api/mouser-search"&&req.method==="POST"){
   if(!env.MOUSER_SEARCH_KEY)return reply({error:"MOUSER_SEARCH_KEY secret is not configured"},503);
   const b=await req.json().catch(()=>({}));
   const keyword=String(b.keyword||"").trim();
   if(!keyword)return reply({error:"keyword is required"},400);
   const t0=Date.now();
   const r=await fetch("https://api.mouser.com/api/v1/search/keyword?apiKey="+encodeURIComponent(env.MOUSER_SEARCH_KEY||"")+"",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({SearchByKeywordRequest:{keyword,records:50,startingRecord:0,searchOptions:""}})});
   const text=await r.text();
   let data=null;try{data=JSON.parse(text)}catch(e){}
   if(!r.ok||!data)return reply({error:"Mouser Search API request failed",diagnostics:{status:r.status,ms:Date.now()-t0,bodyPreview:text.slice(0,300)}},502);
   const sr=data.SearchResults||{};
   const parts=sr.Parts||[];
   const attrFreq={};
   for(const p of parts){for(const a of (p.ProductAttributes||[])){attrFreq[a.AttributeName]=(attrFreq[a.AttributeName]||0)+1}}
   return reply({numberOfResult:sr.NumberOfResult??parts.length,returned:parts.length,ms:Date.now()-t0,attrFreq,parts:parts.map(p=>({mpn:p.ManufacturerPartNumber,manufacturer:p.Manufacturer,mouserPartNumber:p.MouserPartNumber,description:p.Description,dataSheetUrl:p.DataSheetUrl,productAttributes:p.ProductAttributes||[]}))});
  }
 if(req.method!=="GET"&&req.method!=="HEAD")return new Response("Method not allowed",{status:405});
 return new Response(APP,{headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store","X-Content-Type-Options":"nosniff","Referrer-Policy":"no-referrer"}});
}};
