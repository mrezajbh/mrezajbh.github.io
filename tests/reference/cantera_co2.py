"""Reference values for the thermal CO2 chemistry of the page "Microwave plasma": equilibrium and reaction rates with Cantera.

usage: cantera_co2.py <out.json>        (needs Cantera)

The gas holds CO2, CO, O2 and O with the NASA polynomials of nasa_gas.yaml and the reactions of GRI-Mech 3.0 between
these four species (gri30.yaml: 2 O + M = O2 + M, O + CO (+M) = CO2 (+M), O2 + CO = O + CO2), the same data as the
model of the page. Amounts count per mol of CO2 fed: a is the CO, b the O atoms."""
import sys, json, random
import cantera as ct

PHASE = """
phases:
- name: co2
  thermo: ideal-gas
  kinetics: gas
  species: [{nasa_gas.yaml/species: [CO2, CO, O2, O]}]
  reactions: [{gri30.yaml/reactions: declared-species}]
  skip-undeclared-third-bodies: true
  state: {T: 300.0, P: 1 atm}
"""
gas = ct.Solution(yaml=PHASE)
assert gas.n_reactions == 3, [r.equation for r in gas.reactions()]
BAR = 1e5

def fed(gas):
    """mol of CO and of O atoms per mol of CO2 fed (carbon balance)."""
    x = dict(zip(gas.species_names, gas.X))
    carbon = x["CO2"] + x["CO"]
    return x["CO"] / carbon, x["O"] / carbon

# 1. equilibrium of pure CO2 at fixed temperature and pressure
equilibrium = []
for p in (0.1, 0.3, 1.0):
    for T in range(1000, 5001, 100):
        gas.TPX = T, p * BAR, "CO2:1"
        gas.equilibrate("TP", rtol=1e-12, max_steps=5000)
        a, b = fed(gas)
        equilibrium.append([T, p, a, b])

# 2. net rates of formation of CO and O in mixtures away from equilibrium, and the turnover of each (the scale of the net rate)
rnd = random.Random(7)
rates = []
for _ in range(300):
    T = rnd.uniform(1500, 5000)
    p = rnd.uniform(0.1, 1.0)
    a = rnd.uniform(0.001, 0.999)
    b = a * rnd.uniform(0.001, 0.999)
    n = {"CO2": 1 - a, "CO": a, "O2": (a - b) / 2, "O": b}                 # mol per mol CO2 fed
    gas.TPX = T, p * BAR, n
    total = sum(n.values())
    volume = total * ct.gas_constant * T / (p * BAR)                       # m3 per kmol CO2 fed
    w = dict(zip(gas.species_names, gas.net_production_rates))             # kmol/(m3 s)
    turnover = dict(zip(gas.species_names, gas.creation_rates + gas.destruction_rates))   # made plus used up
    rates.append([T, p, a, b, w["CO"] * volume, w["O"] * volume, turnover["CO"] * volume, turnover["O"] * volume])   # 1/s, per mol CO2 fed

out = {"program": "Cantera " + ct.__version__, "thermo": "nasa_gas.yaml", "reactions": [r.equation for r in gas.reactions()],
       "equilibrium_columns": ["T in K", "p in bar", "CO per CO2 fed", "O atoms per CO2 fed"], "equilibrium": equilibrium,
       "rates_columns": ["T in K", "p in bar", "CO per CO2 fed", "O atoms per CO2 fed", "d(CO)/dt in 1/s", "d(O)/dt in 1/s",
                         "CO made plus CO used up in 1/s", "O made plus O used up in 1/s"], "rates": rates}
with open(sys.argv[1], "w", encoding="utf-8") as f:
    json.dump(out, f, separators=(",", ":"))
    f.write("\n")
print(len(equilibrium), "equilibrium states and", len(rates), "rate states written with", out["program"])
