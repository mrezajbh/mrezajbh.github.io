"""Reads the published cost data behind the page "Levelized cost" and writes assets/data/levelized-cost.json.

Source: PyPSA technology-data, version 0.16.0, https://github.com/PyPSA/technology-data (doi:10.5281/zenodo.24315236):
  outputs/costs_<year>.csv for 2020, 2025, ..., 2050      investment, fixed and variable operation and maintenance,
                                                          lifetime, efficiency, each row with its own source
  inputs/technology_data_for_el_and_dh.xlsx               data sheets of the Danish Energy Agency: full-load hours,
                                                          and data sheet 21 of wind turbines at sea
  inputs/data_sheets_for_renewable_fuels.xlsx             data sheet 86 AEC 100 MW: electricity per kg of hydrogen;
                                                          data sheet 103 Hydrogen to Ammonia: what the plant takes in;
                                                          data sheet 98 Methanol from hydrogen: what the plant takes in
  inputs/technology_data_for_carbon_capture_transport_storage.xlsx    data sheet 403.a Direct air capture: heat and
                                                          electricity per tonne of CO2
  inputs/technology_data_for_industrial_process_heat.xlsx data sheet 310.1 Electric boiler steam, to check its rows
  inputs/prc_hicp_aind__custom_20097956_spreadsheet.xlsx  Eurostat, rise of consumer prices by year, with which the cost
                                                          table brings every cost to money of 2025

usage: python technology_data.py <folder with the files above> <site folder>          (needs openpyxl)

The cost table gives values for every fifth year; the data sheets give values for 2020, 2030, 2040 and 2050 (sheets 21,
98 and 403.a also for 2025), and the years between are the mean of their neighbours, which is how the cost table fills its own values
(tests/tools.test.mjs checks that on the costs).

Four plants are not copied from the rows of the cost table as they stand, and the script says why and checks its reading:
  wind turbines at sea   the row "offwind" of the cost table leaves out the installation of the grid connection, because
                         PyPSA-Eur adds the connection by distance, and its variable cost is a placeholder. This script
                         takes the whole investment and the variable cost from data sheet 21 and brings them to money of
                         2025 as the cost table does. It asserts that the same steps, with the installation of the grid
                         connection taken out, give the row of the cost table.
  ammonia                investment, fixed and variable cost and lifetime are the rows "Haber-Bosch" of the cost table,
                         and the script asserts that they are data sheet 103 in money of 2025. What the plant takes in
                         per unit of ammonia is read from data sheet 103 itself, which describes the same plant.
  methanol               investment, fixed cost and lifetime are the rows "methanolisation" of the cost table, and the
                         script asserts that they are data sheet 98 in money of 2025. Hydrogen, CO2, electricity and steam
                         per tonne of methanol are read from data sheet 98 itself; the cost table takes them from another
                         report.
  direct air capture     investment, fixed cost and lifetime are the rows "direct air capture" of the cost table (data
                         sheet 403.a in money of 2025, asserted). Heat and electricity per tonne of CO2 are read from data
                         sheet 403.a itself; the cost table takes them from another paper.
The rows "electric boiler steam" of the cost table are used as they stand; the script asserts that they are data sheet 310.1
in money of 2025."""
import csv, json, math, os, sys, warnings
import openpyxl

folder, site = sys.argv[1], sys.argv[2]
YEARS = [2020, 2025, 2030, 2035, 2040, 2045, 2050]
MONEY = 2025
# id on the page: (name in the cost table, name on the page, what it makes, data sheet with the full-load hours, label of that row)
TECH = {
    "wind": ("onwind", "Wind turbines on land", "electricity", "20 Onshore turbines", "Average annual full-load hours"),
    "pv": ("solar-utility", "Solar PV on the ground, fixed", "electricity", "22 Utility-scale PV", "Average annual full-load hours [MWh_e/MW_e]"),
    "pv-tracking": ("solar-utility single-axis tracking", "Solar PV on the ground, single-axis tracking", "electricity", "22 Utility-scale PV tracker", "Average annual full-load hours [MWh_e/MW_e]"),
    "electrolysis": ("electrolysis", "Alkaline electrolysis, 100 MW", "hydrogen", None, None),
    "ammonia": ("Haber-Bosch", "Ammonia from hydrogen and nitrogen", "ammonia", None, None),
    "methanol": ("methanolisation", "Methanol from hydrogen and CO₂", "methanol", None, None),
    "dac": ("direct air capture", "Direct air capture of CO₂", "co2", None, None),
    "boiler": ("electric boiler steam", "Electric boiler for steam", "heat", None, None),
}
PARAMETERS = ["investment", "FOM", "VOM", "lifetime", "efficiency"]
EL, FUELS = "Danish Energy Agency, inputs/technology_data_for_el_and_dh.xlsx", "Danish Energy Agency, inputs/data_sheets_for_renewable_fuels.xlsx"
CCS, HEAT = "Danish Energy Agency, inputs/technology_data_for_carbon_capture_transport_storage.xlsx", "Danish Energy Agency, inputs/technology_data_for_industrial_process_heat.xlsx"

table = {y: {(r["technology"], r["parameter"]): r for r in csv.DictReader(open(os.path.join(folder, f"costs_{y}.csv"), encoding="utf-8"))} for y in YEARS}
warnings.filterwarnings("ignore")
one = lambda s: " ".join(str(s).split())


def sheet_rows(book, sheet, labels, least=5):
    """the central estimates of the rows with one of `labels`, as {label: {year: value}}; the row of the years holds at least `least` years"""
    rows = [[c for c in r] for r in book[sheet].iter_rows(values_only=True)]
    head = next(r for r in rows if sum(isinstance(c, (int, float)) and 2010 <= c <= 2050 for c in r) >= least)
    cols = [i for i, c in enumerate(head) if isinstance(c, (int, float)) and 2010 <= c <= 2050]
    cols = [i for n, i in enumerate(cols) if all(head[a] < head[b] for a, b in zip(cols[:n], cols[1:n + 1]))]       # the central estimates: the years that rise from the left; the lower and upper estimates follow
    assert 4 <= len(cols) <= 5, (sheet, head)
    out = {}
    for label in labels:
        hit = [r for r in rows if any(isinstance(c, str) and one(c) == one(label) for c in r[:3])]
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


def rows_of(name, parameters):
    """rows of the cost table for one technology: values for all YEARS, unit, source and description"""
    out = {}
    for p in parameters:
        rows = [table[y].get((name, p)) for y in YEARS]
        if not any(rows):
            continue
        assert all(rows), (name, p)
        first = rows[0]
        assert all(r["unit"] == first["unit"] and r["source"] == first["source"] and r["further description"] == first["further description"] for r in rows), (name, p)
        out[p] = dict(values=[float(r["value"]) for r in rows], unit=first["unit"], source=one(first["source"]), row=one(first["further description"]),
                      money=sorted({int(float(r["currency_year"])) for r in rows if r["currency_year"]}))
    return out


def close(mine, theirs, what, digits=4):
    """the values of the cost table are rounded to four digits after the point"""
    for a, b in zip(mine, theirs):
        assert abs(a - b) <= 0.6 * 10 ** -digits + 1e-9 * abs(b), (what, mine, theirs)


power = openpyxl.load_workbook(os.path.join(folder, "technology_data_for_el_and_dh.xlsx"), read_only=True, data_only=True)
fuels = openpyxl.load_workbook(os.path.join(folder, "data_sheets_for_renewable_fuels.xlsx"), read_only=True, data_only=True)
capture = openpyxl.load_workbook(os.path.join(folder, "technology_data_for_carbon_capture_transport_storage.xlsx"), read_only=True, data_only=True)
process = openpyxl.load_workbook(os.path.join(folder, "technology_data_for_industrial_process_heat.xlsx"), read_only=True, data_only=True)

tech = {}
for key, (name, title, makes, sheet, label) in TECH.items():
    t = dict(name=title, table=name, makes=makes, **rows_of(name, PARAMETERS))
    if sheet:
        known = sheet_rows(power, sheet, [label])[label]
        t["hours"] = dict(values=between(known), sheet={str(y): v for y, v in known.items() if y in YEARS}, source=EL, row=f"{sheet}: {label}")
    tech[key] = t

# data sheet of the electrolysis: the electricity per kg of hydrogen and the hydrogen output, to check the heating value behind the efficiency
labels = ["Electricity consumption [stack+BOP level, KWh/kgH2]", "Hydrogen Output (% total input_e [MWh / MWh])"]
aec = sheet_rows(fuels, "86 AEC 100 MW", labels)
sheet86 = dict(sheet="86 AEC 100 MW", source=FUELS,
               years=sorted(aec[labels[0]]), electricity_kwh_per_kg=[aec[labels[0]][y] for y in sorted(aec[labels[0]])], hydrogen_output_percent=[aec[labels[1]][y] for y in sorted(aec[labels[1]])])

# ---------- the rise of prices: Eurostat, as scripts/_helpers.py of the cost data reads and applies it ----------
EEA = "European Economic Area (EEA18-1995, EEA28-2004, EEA30-2007, EEA31-2013, EEA30-2020)"
HICP = "prc_hicp_aind__custom_20097956_spreadsheet.xlsx"
grid = [list(r) for r in openpyxl.load_workbook(os.path.join(folder, HICP), data_only=True)["Sheet 1"].iter_rows(values_only=True)]
head, line = next(r for r in grid if r[0] == "TIME"), next(r for r in grid if r[0] == EEA)
rate = {int(y): float(v) for y, v in zip(head[1:], line[1:]) if y and isinstance(v, (int, float))}       # % a year


def since(year):
    """how many euros of MONEY one euro of `year` is: the product of the yearly rises in between"""
    assert all(y in rate for y in range(year + 1, MONEY + 1)), year          # the cost data would fill a missing year with the mean of all years; none is missing here
    return math.prod(1 + rate[y] / 100 for y in range(year + 1, MONEY + 1))


prices = dict(data="Eurostat, HICP, annual average rate of change, all items (prc_hicp_aind), European Economic Area", file="inputs/" + HICP, to=MONEY,
              percent={str(y): rate[y] for y in range(2016, MONEY + 1)}, since={"2015": since(2015), "2019": since(2019), "2020": since(2020)})

# ---------- wind turbines at sea: data sheet 21, in money of 2020 ----------
S21 = "21 Offshore turbines"
L21 = dict(total="Nominal investment (*total) [M€/MW_e, 2020]", install="Nominal investment (installation: grid connection) [M€/MW_e, 2020]", equipment="Nominal investment (equipment: grid connection) [M€/MW_e, 2020]",
           fixed="Fixed O&M (*total) [€/MW_e/y, 2020]", variable="Variable O&M (*total) [€/MWh_e, 2020]", lifetime="Technical lifetime [years]", hours="Average annual full-load hours [MWh_e/MW_e]")
raw = sheet_rows(power, S21, list(L21.values()))
s21 = {k: {y: float(v) for y, v in raw[label].items()} for k, label in L21.items()}
all21 = {k: between(v) for k, v in s21.items()}
theirs, f20 = rows_of("offwind", ["investment", "FOM", "lifetime"]), since(2020)
close([1000 * (t - i) * f20 for t, i in zip(all21["total"], all21["install"])], theirs["investment"]["values"], "offwind investment")
close([100 * f / (1e6 * (t - i)) for f, t, i in zip(all21["fixed"], all21["total"], all21["install"])], theirs["FOM"]["values"], "offwind FOM")
close(all21["lifetime"], theirs["lifetime"]["values"], "offwind lifetime")
row = lambda k, more="": f"{S21}: {L21[k]}{more}"
tech = dict(list(tech.items())[:1] + [("offshore", dict(
    name="Wind turbines at sea", sheet=S21, makes="electricity",
    investment=dict(values=[round(1000 * t * f20, 4) for t in all21["total"]], unit="EUR/kW_e", source=EL, row=row("total", f", in money of {MONEY}"), money=[MONEY]),
    FOM=dict(values=[round(100 * f / (1e6 * t), 4) for f, t in zip(all21["fixed"], all21["total"])], unit="%/year", source=EL, row=row("fixed", ", as a share of the investment in the row above"), money=[2020]),
    VOM=dict(values=[round(v * f20, 4) for v in all21["variable"]], unit="EUR/MWh_e", source=EL, row=row("variable", f", in money of {MONEY}"), money=[MONEY]),
    lifetime=dict(values=all21["lifetime"], unit="years", source=EL, row=row("lifetime"), money=[2020]),
    hours=dict(values=all21["hours"], sheet={str(y): v for y, v in s21["hours"].items()}, source=EL, row=row("hours"))))] + list(tech.items())[1:])
sheet21 = dict(sheet=S21, source=EL, money=2020, years=sorted(s21["total"]), rows={L21[k]: [s21[k][y] for y in sorted(s21[k])] for k in L21},
               table=dict(name="offwind", investment=theirs["investment"], FOM=theirs["FOM"], VOM=rows_of("offwind", ["VOM"])["VOM"]))

# ---------- ammonia: data sheet 103, in money of 2015 ----------
S103 = "103 Hydrogen to Ammonia"
L103 = dict(nitrogen="N2 Consumption, [t/t] Ammonia", hydrogen_mass="Hydrogen Consumption, [t/t] Ammonia", hydrogen="Hydrogen Consumption, [MWh/MWh Total Input]", electricity="Electricity Consumption, [MWh/MWh Total Input]",
            ammonia="Ammonia Output, [MWh/MWh Total Input]", lifetime="Technical lifetime [years]", investment="Specific investment [M€ /MW Ammonia output]", fixed="Fixed O&M [k€/MW Ammonia/year]",
            variable="Variable O&M [€/MWh Ammonia]", markup="Specific investment mark-up factor optional ASU", energy="Specific energy content [GJ/ton Ammonia]",
            size="Typical total plant size, [TPD] (ton per day)", size_mw="Typical total plant size, [MW] (Ammonia output)")
raw = sheet_rows(fuels, S103, list(L103.values()))
s103 = {k: {y: float(v) for y, v in raw[label].items()} for k, label in L103.items()}
all103, f15, hb = {k: between(v) for k, v in s103.items()}, since(2015), tech["ammonia"]
close([1000 * v * f15 for v in all103["investment"]], hb["investment"]["values"], "Haber-Bosch investment")
close([v * f15 for v in all103["variable"]], hb["VOM"]["values"], "Haber-Bosch VOM")
close([100 * f / (1000 * v) for f, v in zip(all103["fixed"], all103["investment"])], hb["FOM"]["values"], "Haber-Bosch FOM")
close(all103["lifetime"], hb["lifetime"]["values"], "Haber-Bosch lifetime")
title = next(one(c) for r in fuels[S103].iter_rows(max_row=1, values_only=True) for c in r if isinstance(c, str) and "mmonia" in c)
asu = rows_of("air separation unit", ["investment", "FOM", "lifetime", "electricity-input"])
need = lambda k, unit: dict(values=all103[k], unit=unit, source=FUELS, row=f"{S103}: {L103[k]}")
hb["needs"] = dict(hydrogen=need("hydrogen", "MWh/MWh total input"), electricity=need("electricity", "MWh/MWh total input"), ammonia=need("ammonia", "MWh/MWh total input"),
                   nitrogen=need("nitrogen", "t/t"), markup=need("markup", "factor"), energy=need("energy", "GJ/t"), asu=asu["electricity-input"])
load = sheet_rows(fuels, S103, ["Operation capacity"])["Operation capacity"]
# rows of the cost table that the page does not use: there the hydrogen and the electricity of the plant come from another report than its costs
sheet103 = dict(sheet=S103, title=title, source=FUELS, money=2015, years=sorted(s103["investment"]), rows={L103[k]: [s103[k][y] for y in sorted(s103[k])] for k in L103},
                operation=[load[y] for y in sorted(load)], asu=dict(name="air separation unit", investment=asu["investment"], FOM=asu["FOM"], lifetime=asu["lifetime"]),
                unused=rows_of("Haber-Bosch", ["hydrogen-input", "electricity-input"]))

# ---------- methanol: data sheet 98, in money of 2020 ----------
S98 = "98 Methanol from hydrogen"
L98 = dict(co2="CO2 [ton/ton-methanol]", hydrogen_mass="Hydrogen [ton/ton-methanol]", hydrogen="Hydrogen [MWh/ton-methanol]", electricity="Electricity [MWh/ton-methanol]", steam="Net steam [MWh/ton-methanol]",
           methanol="Methanol [MWh/MWh total input]", heat="District heating [MWh/MWh total input]", loss="Heat loss [MWh/MWh total input]", water="Water [ton/ton-methanol]", lifetime="Technical lifetime [years]",
           investment="Specific investment [M€/MW-methanol]", fixed="Fixed O&M [k€/[MW-methanol/year]]", variable="Variable O&M [€/MWh-methanol]", energy="Specific energy content [GJ/ton-methanol]",
           size="Typical total plant size [TPD]")
raw = sheet_rows(fuels, S98, list(L98.values()))
s98 = {k: {y: float(v) for y, v in raw[label].items()} for k, label in L98.items()}
all98, me = {k: between(v) for k, v in s98.items()}, tech["methanol"]
close([1000 * v * f20 for v in all98["investment"]], me["investment"]["values"], "methanol investment")
close([100 * f / (1000 * v) for f, v in zip(all98["fixed"], all98["investment"])], me["FOM"]["values"], "methanol FOM")
close(all98["lifetime"], me["lifetime"]["values"], "methanol lifetime")
assert not any(all98["variable"]) and "VOM" not in me, "the data sheet and the cost table give no variable cost"
need = lambda k, unit: dict(values=all98[k], unit=unit, source=FUELS, row=f"{S98}: {L98[k]}")
me["needs"] = dict(hydrogen=need("hydrogen", "MWh/t"), co2=need("co2", "t/t"), electricity=need("electricity", "MWh/t"), steam=need("steam", "MWh/t"), energy=need("energy", "GJ/t"))
title = next(one(c) for r in fuels[S98].iter_rows(max_row=1, values_only=True) for c in r if isinstance(c, str) and "ethanol" in c)
# rows of the cost table that the page does not use: there the hydrogen, the CO2 and the electricity of the plant come from another report than its costs
sheet98 = dict(sheet=S98, title=title, source=FUELS, money=2020, years=sorted(s98["investment"]), rows={L98[k]: [s98[k][y] for y in sorted(s98[k])] for k in L98},
               unused=rows_of("methanolisation", ["hydrogen-input", "carbondioxide-input", "electricity-input", "heat-output"]))

# ---------- direct air capture: data sheet 403.a, in money of 2020 ----------
S403 = "403.a Direct air capture"
L403 = dict(heat="C1) Heat input (MWh/t CO2-output)", electricity="C2) Eletricity input (MWh/t CO2-output)", compression="CO₂ compression and dehydration - Electricity input (MWh/t CO₂ output)",
            lifetime="Technical lifetime (years)", investment="Specific investment (mill € /[t CO2 output/hour])", fixed="Fixed O&M (mill € /[t CO2 output/hour])")
raw = sheet_rows(capture, S403, list(L403.values()))
s403 = {k: {y: float(v) for y, v in raw[label].items()} for k, label in L403.items()}
all403, dac = {k: between(v) for k, v in s403.items()}, tech["dac"]
close([1e6 * v * f20 for v in all403["investment"]], dac["investment"]["values"], "direct air capture investment")
close([100 * f / v for f, v in zip(all403["fixed"], all403["investment"])], dac["FOM"]["values"], "direct air capture FOM")
close(all403["lifetime"], dac["lifetime"]["values"], "direct air capture lifetime")
assert "VOM" not in dac and "efficiency" not in dac
need = lambda k: dict(values=all403[k], unit="MWh/t", source=CCS, row=f"{S403}: {L403[k]}")
dac["needs"] = dict(heat=need("heat"), electricity=need("electricity"), compression=need("compression"))
# rows of the cost table that the page does not use: there the heat and the electricity of the unit come from another paper than its costs
sheet403 = dict(sheet=S403, source=CCS, money=2020, years=sorted(s403["investment"]), rows={L403[k]: [s403[k][y] for y in sorted(s403[k])] for k in L403},
                unused=rows_of("direct air capture", ["electricity-input", "heat-input"]))

# ---------- the electric boiler: data sheet 310.1, in money of 2019 ----------
S310 = next(n for n in process.sheetnames if n.strip() == "310.1 Electric boiler steam")
L310 = dict(efficiency="Total efficiency, net (%), annual average", lifetime="Technical lifetime (years)", investment="Nominal investment (M€ per MW)", fixed="Fixed O&M (€/MJ/s/year)", variable="Variable O&M (€/MWh)")
raw = sheet_rows(process, S310, list(L310.values()), least=4)
s310 = {k: {y: float(v) for y, v in raw[label].items()} for k, label in L310.items()}
all310, f19, bo = {k: between(v) for k, v in s310.items()}, since(2019), tech["boiler"]
close([1000 * v * f19 for v in all310["investment"]], bo["investment"]["values"], "boiler investment")
close([100 * f / (1e6 * v) for f, v in zip(all310["fixed"], all310["investment"])], bo["FOM"]["values"], "boiler FOM")
close([v * f19 for v in all310["variable"]], bo["VOM"]["values"], "boiler VOM")
close([v / 100 for v in all310["efficiency"]], bo["efficiency"]["values"], "boiler efficiency")
close(all310["lifetime"], bo["lifetime"]["values"], "boiler lifetime")
sheet310 = dict(sheet=S310.strip(), source=HEAT, money=2019, years=sorted(s310["investment"]), rows={L310[k]: [s310[k][y] for y in sorted(s310[k])] for k in L310})

out = dict(data="PyPSA technology-data, version 0.16.0", doi="10.5281/zenodo.24315236", money=f"EUR of {MONEY}", years=YEARS, tech=tech, sheet86=sheet86, prices=prices, sheet21=sheet21, sheet103=sheet103,
           sheet98=sheet98, sheet403=sheet403, sheet310=sheet310)
json.dump(out, open(os.path.join(site, "assets/data/levelized-cost.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
print("written", {k: [p for p in PARAMETERS + ["hours", "needs"] if p in v] for k, v in tech.items()})
print("euros of 2025 for one euro of 2015, of 2019 and of 2020:", round(f15, 6), round(f19, 6), round(f20, 6))
