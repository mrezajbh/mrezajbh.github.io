"""Reference values for the limit lines of the methanol chart of literature.html.

Run from the repository with a Python that has Cantera 3.2.0:

    python -I -B tests/reference/cantera_methanol.py assets/data/co2-methanol.json tests/data/methanol-limit.json

The script reads the NASA polynomials that the page uses from the first file and stops if they are not those of
Cantera's own data file nasa_gas.yaml. It then lets Cantera's equilibrium solver find the mixture of CO2, H2, CH3OH
and H2O at equilibrium (an ideal gas of these four species alone) and writes the methanol made per CO2 fed.
The page finds the same number from the equilibrium constant of CO2 + 3 H2 = CH3OH + H2O (assets/js/methanol-limit.js).
"""
import json
import sys

import cantera as ct

NAMES = ["CO2", "H2", "CH3OH", "H2O"]
TEMPERATURES = range(150, 411, 20)                 # degrees Celsius: the axis of the chart
PRESSURES = [0.4, 1, 3, 10, 20, 30, 50, 80, 100]   # bar: the pressures of the published results, and 1 and 100
FEEDS = [1, 2, 3, 4, 6, 10]                        # mol of H2 per mol of CO2


def main(source, target):
    thermo = json.load(open(source, encoding="utf-8"))["thermo"]
    species = {s.name: s for s in ct.Species.list_from_file("nasa_gas.yaml") if s.name in NAMES}
    for name in NAMES:
        data = species[name].thermo.input_data
        assert data["model"] == "NASA7" and data["temperature-ranges"][:2] == [200.0, 1000.0], name
        assert [float(x) for x in data["data"][0]] == thermo["sp"][name], name + ": the page does not hold Cantera's coefficients"
        assert abs(species[name].thermo.reference_pressure - ct.one_atm) < 1e-9, name
    assert thermo["T"] == [200, 1000] and abs(thermo["P0"] - ct.one_atm / 1e5) < 1e-15

    gas = ct.Solution(thermo="ideal-gas", species=[species[n] for n in NAMES])
    states = []
    for t in TEMPERATURES:
        for p in PRESSURES:
            for h in FEEDS:
                gas.TPX = t + 273.15, p * 1e5, {"CO2": 1, "H2": h}
                gas.equilibrate("TP", rtol=1e-13, max_steps=100000)
                x = gas.mole_fraction_dict(threshold=0)
                states.append([t, p, h, x["CH3OH"] / (x["CH3OH"] + x["CO2"])])   # carbon is in CO2 or in methanol

    out = {"program": "Cantera " + ct.__version__, "data": "nasa_gas.yaml",
           "columns": ["temperature (degrees Celsius)", "pressure (bar)", "mol of H2 per mol of CO2 in the feed", "mol of methanol per mol of CO2 fed"],
           "states": states}
    with open(target, "w", encoding="utf-8") as f:
        json.dump(out, f, separators=(",", ":"))
        f.write("\n")
    print(f"{len(states)} states, {out['program']}")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
