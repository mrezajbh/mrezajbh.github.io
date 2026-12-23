"""Reference values of the Amphlett fuel cell model from the program OPEM, for the checks of the page "PEM fuel cell".

usage: opem_amphlett.py <out.json>        (needs OPEM: pip install opem==1.4)

The grid covers the ranges of the inputs of the page. The active area, the membrane thickness and the limiting
current density are those of OPEM's own test set, as on the page. Nothing is rounded here.
The electronic resistance is passed as 0 ohm: the page has none, and OPEM 1.4's Eta_Ohmic_Calc returns no number
with its own default (None), because its check of that argument catches only a ValueError.
OPEM: Haghighi, Askari, Hamidi and Rahimi, J. Open Source Softw. 3 (2018) 676, doi 10.21105/joss.00676."""
import sys, json, itertools
import opem
from opem.Static import Amphlett as A

AREA, THICKNESS, J_MAX = 50.6, 0.0178, 1.5          # cm2, cm, A/cm2
rows = []
CURRENT_DENSITIES = [0.02, 0.06] + [k / 10 for k in range(1, 15)]     # A/cm2, the range of the page's slider
for celsius, p_h2, p_o2, lam in itertools.product((50, 70, 90), (1, 2, 3), (0.2, 1, 3), (14, 18, 23)):
    T = celsius + 273.15
    for j in CURRENT_DENSITIES:
        i = j * AREA
        nernst = A.Enernst_Calc(T, p_h2, p_o2)
        act = A.Eta_Act_Calc(T, p_o2, p_h2, i, AREA)
        ohm = A.Eta_Ohmic_Calc(i, THICKNESS, AREA, T, lam, 0)
        conc = A.Eta_Conc_Calc(i, AREA, A.B_Calc(T), J_MAX)
        cell = A.Vcell_Calc(nernst, A.Loss_Calc(act, ohm, conc))
        rows.append([celsius, p_h2, p_o2, lam, j, nernst, act, ohm, conc, cell])

assert all(isinstance(v, (int, float)) for r in rows for v in r), "OPEM returned no number for a state"
out = {"program": "OPEM " + opem.__version__, "module": "opem.Static.Amphlett",
       "area_cm2": AREA, "thickness_cm": THICKNESS, "limiting_current_density": J_MAX, "electronic_resistance_ohm": 0,
       "columns": ["temperature in C", "hydrogen pressure in atm", "oxygen pressure in atm", "lambda", "current density in A/cm2",
                   "Nernst voltage", "activation loss", "ohmic loss", "concentration loss", "cell voltage, all in V"],
       "rows": rows}
with open(sys.argv[1], "w", encoding="utf-8") as f:
    json.dump(out, f, separators=(",", ":"))
    f.write("\n")
print(len(rows), "states written with", out["program"])
