"""Reads the published cost data behind the page "Levelized cost" and writes assets/data/levelized-cost.json.

Source: PyPSA technology-data, version 0.16.0, https://github.com/PyPSA/technology-data (doi:10.5281/zenodo.24315236):
  outputs/costs_<year>.csv for 2020, 2025, ..., 2050      investment, fixed and variable operation and maintenance,
                                                          lifetime, efficiency, each row with its own source
  inputs/technology_data_for_el_and_dh.xlsx               data sheets of the Danish Energy Agency: full-load hours
  inputs/data_sheets_for_renewable_fuels.xlsx             data sheet 86 AEC 100 MW: electricity per kg of hydrogen

usage: python technology_data.py <folder with the files above> <site folder>          (needs openpyxl)

Nothing is changed on the way. The cost table gives values for every fifth year; the data sheets give full-load hours
for 2020, 2030, 2040 and 2050, and the years between are the mean of their neighbours, which is how the cost table
fills its own values (tests/tools.test.mjs checks that on the costs)."""
import csv, json, os, sys, warnings
import openpyxl

folder, site = sys.argv[1], sys.argv[2]
YEARS = [2020, 2025, 2030, 2035, 2040, 2045, 2050]
# id on the page: (name in the cost table, name on the page, what it makes, data sheet with the full-load hours, label of that row)
TECH = {
    "wind": ("onwind", "Wind turbines on land", "electricity", "20 Onshore turbines", "Average annual full-load hours"),
    "pv": ("solar-utility", "Solar PV on the ground, fixed", "electricity", "22 Utility-scale PV", "Average annual full-load hours [MWh_e/MW_e]"),
    "pv-tracking": ("solar-utility single-axis tracking", "Solar PV on the ground, single-axis tracking", "electricity", "22 Utility-scale PV tracker", "Average annual full-load hours [MWh_e/MW_e]"),
    "electrolysis": ("electrolysis", "Alkaline electrolysis, 100 MW", "hydrogen", None, None),
}
PARAMETERS = ["investment", "FOM", "VOM", "lifetime", "efficiency"]

table = {y: {(r["technology"], r["parameter"]): r for r in csv.DictReader(open(os.path.join(folder, f"costs_{y}.csv"), encoding="utf-8"))} for y in YEARS}
warnings.filterwarnings("ignore")


def sheet_rows(book, sheet, labels):
    """the central estimates of the rows whose label starts with one of `labels`, as {label: {year: value}}"""
    rows = [[c for c in r] for r in book[sheet].iter_rows(values_only=True)]
    head = next(r for r in rows if sum(isinstance(c, (int, float)) and 2010 <= c <= 2050 for c in r) >= 5)
    cols = [i for i, c in enumerate(head) if isinstance(c, (int, float)) and 2010 <= c <= 2050][:5]      # the first five year columns are the central estimates
    assert [head[i] for i in cols] == sorted(head[i] for i in cols), (sheet, head)
    out = {}
    for label in labels:
        hit = [r for r in rows if any(isinstance(c, str) and c.strip() == label for c in r[:3])]
        assert len(hit) == 1, (sheet, label, len(hit))
        out[label] = {int(head[i]): hit[0][i] for i in cols}
    return out


def between(known):
    """values for all YEARS from the years of a data sheet; a year between two of them is the mean of its neighbours"""
    out = []
    for y in YEARS:
        if y in known:
            out.append(known[y])
        else:
            assert y - 5 in known and y + 5 in known, (y, known)
            out.append((known[y - 5] + known[y + 5]) / 2)
    return out


power = openpyxl.load_workbook(os.path.join(folder, "technology_data_for_el_and_dh.xlsx"), read_only=True, data_only=True)
fuels = openpyxl.load_workbook(os.path.join(folder, "data_sheets_for_renewable_fuels.xlsx"), read_only=True, data_only=True)

tech = {}
for key, (name, title, makes, sheet, label) in TECH.items():
    t = dict(name=title, table=name, makes=makes)
    for p in PARAMETERS:
        rows = [table[y].get((name, p)) for y in YEARS]
        if not any(rows):
            continue
        assert all(rows), (name, p)
        first = rows[0]
        assert all(r["unit"] == first["unit"] and r["source"] == first["source"] and r["further description"] == first["further description"] for r in rows), (name, p)
        t[p] = dict(values=[float(r["value"]) for r in rows], unit=first["unit"], source=" ".join(first["source"].split()), row=" ".join(first["further description"].split()),
                    money=sorted({int(float(r["currency_year"])) for r in rows if r["currency_year"]}))
    if sheet:
        known = sheet_rows(power, sheet, [label])[label]
        t["hours"] = dict(values=between(known), sheet={str(y): v for y, v in known.items() if y in YEARS}, source="Danish Energy Agency, inputs/technology_data_for_el_and_dh.xlsx", row=f"{sheet}: {label}")
    tech[key] = t

# data sheet of the electrolysis: the electricity per kg of hydrogen and the hydrogen output, to check the heating value behind the efficiency
labels = ["Electricity consumption [stack+BOP level, KWh/kgH2]", "Hydrogen Output (% total input_e [MWh / MWh])"]
aec = sheet_rows(fuels, "86 AEC 100 MW", labels)
sheet86 = dict(sheet="86 AEC 100 MW", source="Danish Energy Agency, inputs/data_sheets_for_renewable_fuels.xlsx",
               years=sorted(aec[labels[0]]), electricity_kwh_per_kg=[aec[labels[0]][y] for y in sorted(aec[labels[0]])], hydrogen_output_percent=[aec[labels[1]][y] for y in sorted(aec[labels[1]])])

out = dict(data="PyPSA technology-data, version 0.16.0", doi="10.5281/zenodo.24315236", money="EUR of 2025", years=YEARS, tech=tech, sheet86=sheet86)
json.dump(out, open(os.path.join(site, "assets/data/levelized-cost.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
print("written", {k: [p for p in PARAMETERS + ["hours"] if p in v] for k, v in tech.items()})
