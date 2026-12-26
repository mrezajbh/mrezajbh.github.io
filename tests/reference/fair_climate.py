"""Reference values for the climate model of the game ("The Earth of your Denmark", assets/js/game/climate.js): the
Python package fair 2.2.5 runs the same emissions with the same sets of parameters.

usage: fair_climate.py <parameters.csv> <species.csv> <out.json>        (needs fair and pandas)

parameters.csv and species.csv are the calibrated parameters (500 sets) and the properties of the species from the fair
calibration data 1.6.1, https://doi.org/10.5281/zenodo.23208444 (CC BY 4.0). Only greenhouse gases are counted: carbon
dioxide, methane, nitrous oxide, HFC-134a, and the ozone and the water vapour high up that follow from them.

The emissions are a made path that tests all parts of the model, and not a scenario: they grow with the square of time
until 2025, fall in a straight line until 2100, CO2 even below nothing, stay there until 2150 and stop. The test
(tests/climate.test.mjs) writes them down again by the same rule."""
import sys, json
import numpy as np
import pandas as pd
from fair import FAIR
from fair.interface import fill, initialise

FIRST, LAST, EVERY = 1750, 2200, 10
GAS = {"CO2": "co2", "CH4": "ch4", "N2O": "n2o", "HFC-134a": "f"}
AT_START = {"co2": 0, "ch4": 26.62406681, "n2o": 0.999096312, "f": 0}      # emissions of the time before 1750
MOST = {"co2": 42, "ch4": 370, "n2o": 11, "f": 1500}                       # billion t of CO2, million t of the others (f: of CO2 equivalents) in 2025
THEN = {"co2": -8, "ch4": 90, "n2o": 5, "f": 100}                          # from 2100 to 2150


def emission(gas, year):
    a, b, c = AT_START[gas], MOST[gas], THEN[gas]
    if year <= 2025:
        return a + (b - a) * ((year - 1750) / 275) ** 2
    if year <= 2100:
        return b + (c - b) * (year - 2025) / 75
    return c if year <= 2150 else a


def main(parameters, species, out):
    par, S = pd.read_csv(parameters, index_col=0), pd.read_csv(species, index_col=0)
    sets = list(range(0, len(par), 50))
    P = par.iloc[sets]
    years = list(range(FIRST, LAST + 1))
    f = FAIR(ghg_method="meinshausen2020", ch4_method="thornhill2021")
    f.define_time(FIRST, LAST + 1, 1)
    f.define_scenarios(["path"])
    f.define_configs([str(x) for x in P.index])
    kinds = {"CO2": ("co2", "emissions"), "CH4": ("ch4", "emissions"), "N2O": ("n2o", "emissions"), "HFC-134a": ("f-gas", "emissions"),
             "Ozone": ("ozone", "calculated"), "Stratospheric water vapour": ("h2o stratospheric", "calculated")}
    f.define_species(list(kinds), {k: dict(type=t, input_mode=m, greenhouse_gas=k in GAS, aerosol_chemistry_from_emissions=False,
                                           aerosol_chemistry_from_concentration=k in ("CH4", "N2O")) for k, (t, m) in kinds.items()})
    f.allocate()
    c = f.species_configs
    for k in kinds:
        row = S.loc[k]
        for x in ("tropospheric_adjustment", "forcing_efficacy", "forcing_temperature_feedback", "forcing_scale", "molecular_weight", "baseline_concentration",
                  "forcing_reference_concentration", "iirf_0", "iirf_airborne", "iirf_uptake", "iirf_temperature", "baseline_emissions", "g0", "g1",
                  "greenhouse_gas_radiative_efficiency", "h2o_stratospheric_factor", "ozone_radiative_efficiency", "ch4_lifetime_chemical_sensitivity"):
            if pd.notna(row[x]):
                fill(c[x], row[x], specie=k)
        for i in range(4):
            if pd.notna(row[f"partition_fraction{i}"]):
                fill(c["partition_fraction"], row[f"partition_fraction{i}"], specie=k, gasbox=i)
                fill(c["unperturbed_lifetime"], row[f"unperturbed_lifetime{i}"], specie=k, gasbox=i)
    fill(c["lifetime_temperature_sensitivity"], S.loc["CH4", "lifetime_temperature_sensitivity"])
    f.calculate_concentration_per_emission()
    e = f.climate_configs
    fill(e["ocean_heat_capacity"], P[[f"ocean_heat_capacity[{i}]" for i in range(3)]].values)
    fill(e["ocean_heat_transfer"], P[[f"ocean_heat_transfer[{i}]" for i in range(3)]].values)
    for x in ("deep_ocean_efficacy", "gamma_autocorrelation", "forcing_4co2"):
        fill(e[x], P[x].values)
    for x, v in (("sigma_eta", 0), ("sigma_xi", 0), ("stochastic_run", False), ("use_seed", False), ("seed", 0)):
        fill(e[x], v)
    for x in ("iirf_0", "iirf_uptake", "iirf_temperature", "iirf_airborne"):
        fill(c[x], P[x + "[CO2]"].values, specie="CO2")
    fill(c["baseline_concentration"], P["baseline_concentration[CO2]"].values, specie="CO2")
    for k in ("CO2", "CH4", "N2O", "HFC-134a", "Stratospheric water vapour"):
        fill(c["forcing_scale"], P[f"forcing_scale[{k}]"].values, specie=k)
    for k in ("CH4", "N2O"):
        fill(c["ozone_radiative_efficiency"], P[f"ozone_radiative_efficiency[{k}]"].values, specie=k)
    for k, g in GAS.items():
        per = 1000 / 1300 if g == "f" else 1                               # million t of CO2 equivalents to thousand t of HFC-134a
        f.emissions.loc[dict(scenario="path", specie=k)] = np.array([emission(g, y) * per for y in years])[:, None]
    initialise(f.concentration, c["baseline_concentration"])
    for x in (f.forcing, f.temperature, f.cumulative_emissions, f.airborne_emissions):
        initialise(x, 0)
    f.run(progress=False)
    at = [y - FIRST for y in range(FIRST + 49, LAST + 1, EVERY)]
    pick = lambda v, d: [[round(float(x), d) for x in r] for r in np.asarray(v)[1:][at]]
    here = dict(scenario="path")
    json.dump({"by": "fair 2.2.5, tests/reference/fair_climate.py", "years": [FIRST + i for i in at], "sets": sets,
               "at_start": AT_START, "most": MOST, "then": THEN,
               "t": pick(f.temperature.loc[dict(scenario="path", layer=0)], 5),
               **{q: pick(f.concentration.loc[dict(scenario="path", specie=k)], 3) for k, q in (("CO2", "ppm"), ("CH4", "ch4"), ("N2O", "n2o"))},
               "up": pick(f.toa_imbalance.loc[here], 5)}, open(out, "w"), separators=(",", ":"))
    print("ok", len(at), "years,", len(sets), "sets")


if __name__ == "__main__":
    main(*sys.argv[1:])
