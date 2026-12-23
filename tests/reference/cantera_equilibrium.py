"""Reference equilibria for tests/equilibrium.test.mjs, computed with Cantera (https://cantera.org).

    python cantera_equilibrium.py ../data/equilibrium-cantera.json 100

For each system below it draws random temperatures (300 to 3000 K), pressures (0.01 to 200 bar) and feeds,
and stores the amounts at equilibrium. The thermodynamic data are the files gri30.yaml and graphite.yaml
that come with Cantera, the same data as in src/tools/thermo.js.
"""
import sys, json, random
import cantera as ct

SYSTEMS = {  # name: (species at equilibrium, feed as (species, lowest moles, highest moles))
    "CO2 splitting": (["CO2", "CO", "O2", "O"], [("CO2", 1, 1)]),
    "water splitting": (["H2O", "H2", "O2", "OH", "H", "O"], [("H2O", 1, 1)]),
    "reverse water-gas shift": (["CO2", "H2", "CO", "H2O"], [("CO2", 1, 1), ("H2", 0.5, 5)]),
    "CO2 and H2 with methane": (["CO2", "H2", "CO", "H2O", "CH4"], [("CO2", 1, 1), ("H2", 0.5, 5)]),
    "methanol from CO2": (["CO2", "H2", "CH3OH", "H2O", "CO"], [("CO2", 1, 1), ("H2", 1, 6)]),
    "steam reforming": (["CH4", "H2O", "CO", "H2", "CO2"], [("CH4", 1, 1), ("H2O", 1, 5)]),
    "steam reforming with carbon": (["CH4", "H2O", "CO", "H2", "CO2", "C(gr)"], [("CH4", 1, 1), ("H2O", 0.3, 4)]),
    "dry reforming with carbon": (["CH4", "CO2", "CO", "H2", "H2O", "C(gr)"], [("CH4", 1, 1), ("CO2", 0.3, 3)]),
    "methane pyrolysis": (["CH4", "H2", "C2H2", "C2H4", "C2H6", "C(gr)"], [("CH4", 1, 1)]),
    "ammonia": (["N2", "H2", "NH3"], [("N2", 1, 1), ("H2", 1, 6)]),
    "all 16 species": (["H2", "H", "O", "O2", "OH", "H2O", "CO", "CO2", "CH4", "C2H2", "C2H4", "C2H6", "CH3OH", "N2", "NH3", "C(gr)"],
                       [("CH4", 1, 1), ("CO2", 0, 2), ("H2O", 0, 2), ("N2", 0, 2), ("H2", 0, 2), ("O2", 0, 0.4)]),
}

def main(path, count):
    random.seed(7)
    gri = {s.name: s for s in ct.Species.list_from_file("gri30.yaml")}
    states = []
    for name, (species, feed) in SYSTEMS.items():
        gas = ct.Solution(thermo="ideal-gas", species=[gri[s] for s in species if s != "C(gr)"])
        carbon = ct.Solution("graphite.yaml") if "C(gr)" in species else None
        done = 0
        while done < count:
            T, p = random.uniform(300, 3000), 10 ** random.uniform(-2, 2.3)
            f = {k: (lo if lo == hi else random.uniform(lo, hi)) for k, lo, hi in feed}
            f = {k: v for k, v in f.items() if v > 0}
            try:
                gas.TPX = T, p * 1e5, f
                if carbon:
                    carbon.TP = T, p * 1e5
                    mix = ct.Mixture([(gas, sum(f.values())), (carbon, 0.0)])
                    mix.T, mix.P = T, p * 1e5
                    mix.equilibrate("TP", solver="gibbs", max_steps=5000, rtol=1e-12)
                    n = dict(zip(mix.species_names, mix.species_moles))
                else:
                    q = ct.Quantity(gas, moles=sum(f.values()))
                    q.equilibrate("TP", rtol=1e-12, max_steps=5000)
                    n = dict(zip(gas.species_names, q.moles * q.X))
            except ct.CanteraError:
                continue          # Cantera's own solver did not converge for this state: another one is drawn
            states.append([name, T, p, f, [float(n[s]) for s in species]])
            done += 1
    json.dump({"cantera": ct.__version__, "data": "gri30.yaml and graphite.yaml of Cantera", "seed": 7,
               "systems": {k: v[0] for k, v in SYSTEMS.items()}, "columns": ["system", "T in K", "p in bar", "feed in mol", "mol at equilibrium, in the order of the system"],
               "states": states}, open(path, "w"), separators=(",", ":"))
    print(len(states), "states")

if __name__ == "__main__":
    main(sys.argv[1], int(sys.argv[2]))
