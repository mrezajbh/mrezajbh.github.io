"""The equations of state of the page "Gas compression", and reference values for its checks, from CoolProp.

usage: coolprop_gases.py <gas-eos.json> <gas-coolprop.json>        (needs CoolProp: pip install CoolProp==8.1.0)

1. gas-eos.json (assets/data): the coefficients of the reference equation of state of each gas, as CoolProp holds
   them in its fluid files. They are copied, not rounded. Only the names of the terms are shortened:
   ideal part   lead [a1, a2]: ln(delta) + a1 + a2 tau (the enthalpy and entropy offset of CoolProp is added to it);
                logtau a: a ln(tau); pe [[n, t]]: n ln(1 - exp(-t tau)); pw [[n, t]]: n tau^t
   residual     power [[n, d, t, l]]: n delta^d tau^t exp(-delta^l), without the exponential where l = 0;
                gauss [[n, d, t, eta, epsilon, beta, gamma]]; nonan [[n, a, b, beta, A, B, C, D]] (carbon dioxide only)
   sat          for a gas whose critical temperature lies above 0 degrees C: the short equations for the vapour pressure
                and the density of the saturated vapour, p or rho = reducing value * exp(Tc/T * sum(n theta^t)), theta = 1 - T/Tc
   Tmax       the upper temperature that the paper of each equation states (see STATED below), not the wider one of CoolProp
2. gas-coolprop.json (tests/data): density, enthalpy and entropy in single-phase states, the work and the outlet
   temperature of compression stages, whole compressors with coolers, the work of isothermal compression and points
   of the vapour pressure curve, all computed by CoolProp with the same equations (backend HEOS). Nothing is rounded here.

Oxygen is not among the gases: its equation (Schmidt and Wagner 1985) is stated valid up to 300 K only
(Stewart, Jacobsen and Wagner, J. Phys. Chem. Ref. Data 20 (1991) 917, doi 10.1063/1.555897), and a compressor leaves that range.

CoolProp: Bell, Wronski, Quoilin and Lemort, Ind. Eng. Chem. Res. 53 (2014) 2498, doi 10.1021/ie4033999."""
import sys, json, itertools
import CoolProp
import CoolProp.CoolProp as CP

GASES = [("hydrogen", "Hydrogen", "H2"), ("nitrogen", "Nitrogen", "N2"), ("methane", "Methane", "CH4"),
         ("carbon-monoxide", "CarbonMonoxide", "CO"), ("argon", "Argon", "Ar"), ("carbon-dioxide", "CarbonDioxide", "CO2")]
P_TOP = 1.0e8          # Pa: the page goes to 1,000 bar; every equation here reaches that pressure
# The upper temperature of each equation in K, as its paper states it (titles and abstracts as Crossref holds them):
#   hydrogen         1000  Leachman, Jacobsen, Penoncello and Lemmon, J. Phys. Chem. Ref. Data 38 (2009) 721, doi 10.1063/1.3160306 (abstract)
#   nitrogen         1000  Span, Lemmon, Jacobsen, Wagner and Yokozeki, J. Phys. Chem. Ref. Data 29 (2000) 1361, doi 10.1063/1.1349047 (title)
#   methane           625  Setzmann and Wagner, J. Phys. Chem. Ref. Data 20 (1991) 1061, doi 10.1063/1.555898 (title)
#   carbon monoxide   500  Lemmon and Span, J. Chem. Eng. Data 51 (2006) 785, doi 10.1021/je050186n (the limit in CoolProp's fluid file)
#   argon             700  Tegeler, Span and Wagner, J. Phys. Chem. Ref. Data 28 (1999) 779, doi 10.1063/1.556037 (title)
#   carbon dioxide   1100  Span and Wagner, J. Phys. Chem. Ref. Data 25 (1996) 1509, doi 10.1063/1.555991 (title)
PAPER = {"hydrogen": "Leachman, Jacobsen, Penoncello and Lemmon (2009)", "nitrogen": "Span, Lemmon, Jacobsen, Wagner and Yokozeki (2000)",
         "methane": "Setzmann and Wagner (1991)", "carbon-monoxide": "Lemmon and Span (2006)", "argon": "Tegeler, Span and Wagner (1999)",
         "carbon-dioxide": "Span and Wagner (1996)"}
STATED = {"hydrogen": 1000.0, "nitrogen": 1000.0, "methane": 625.0, "carbon-monoxide": 500.0, "argon": 700.0, "carbon-dioxide": 1100.0}


def terms(key, fluid):
    J = json.loads(CP.get_fluid_param_string(fluid, "JSON"))[0]
    E = J["EOS"][0]
    red = E["STATES"]["reducing"]
    a1 = a2 = 0.0
    logtau = 0.0
    pe, pw = [], []
    for t in E["alpha0"]:
        k = t["type"]
        if k in ("IdealGasHelmholtzLead", "IdealGasHelmholtzEnthalpyEntropyOffset"):
            a1 += t["a1"]; a2 += t["a2"]
        elif k == "IdealGasHelmholtzLogTau":
            logtau += t["a"]
        elif k == "IdealGasHelmholtzPlanckEinstein":
            pe += [[n, tt] for n, tt in zip(t["n"], t["t"])]
        elif k == "IdealGasHelmholtzPlanckEinsteinFunctionT":
            pe += [[n, v / t["Tcrit"]] for n, v in zip(t["n"], t["v"])]
        elif k == "IdealGasHelmholtzPower":
            pw += [[n, tt] for n, tt in zip(t["n"], t["t"])]
        else:
            raise SystemExit(f"{fluid}: a term of the ideal part that this script does not know: {k}")
    power, gauss, nonan = [], [], []
    for t in E["alphar"]:
        k = t["type"]
        if k == "ResidualHelmholtzPower":
            power += [list(x) for x in zip(t["n"], t["d"], t["t"], t["l"])]
        elif k == "ResidualHelmholtzGaussian":
            gauss += [list(x) for x in zip(t["n"], t["d"], t["t"], t["eta"], t["epsilon"], t["beta"], t["gamma"])]
        elif k == "ResidualHelmholtzNonAnalytic":
            nonan += [list(x) for x in zip(t["n"], t["a"], t["b"], t["beta"], t["A"], t["B"], t["C"], t["D"])]
        else:
            raise SystemExit(f"{fluid}: a term of the residual part that this script does not know: {k}")
    out = {"R": E["gas_constant"], "M": E["molar_mass"], "Tr": red["T"], "rhor": red["rhomolar"],
           "Tc": CP.PropsSI("Tcrit", fluid), "pc": CP.PropsSI("pcrit", fluid), "Tmax": STATED[key], "pmax": P_TOP,
           "eos": E["BibTeX_EOS"], "paper": PAPER[key], "lead": [a1, a2], "logtau": logtau, "pe": pe, "pw": pw, "power": power, "gauss": gauss, "nonan": nonan}
    assert STATED[key] <= E["T_max"] and P_TOP <= E["p_max"], (fluid, E["T_max"], E["p_max"])
    if out["Tc"] > 273.15:
        A = J["ANCILLARIES"]
        for key, name in (("pS", "ps"), ("rhoV", "rhov")):
            a = A[key]
            assert a["using_tau_r"] and a["type"] in ("pL", "rhoV"), (fluid, key, a["type"])
            out.setdefault("sat", {})[name] = {"Tr": a["T_r"], "value": a["reducing_value"], "n": a["n"], "t": a["t"]}
    return out


def liquid(fluid, T, p):
    """True where the state is a liquid or lies on the vapour pressure curve: left out of the reference states."""
    Tc = CP.PropsSI("Tcrit", fluid)
    return T < Tc and p >= 0.98 * CP.PropsSI("P", "T", T, "Q", 1, fluid)


def stage(AS, T1, p1, p2, eta):
    AS.update(CoolProp.PT_INPUTS, p1, T1); h1 = AS.hmass(); s1 = AS.smass()
    AS.update(CoolProp.PSmass_INPUTS, p2, s1); T2s = AS.T(); h2s = AS.hmass()
    w = (h2s - h1) / eta
    AS.update(CoolProp.HmassP_INPUTS, h1 + w, p2)
    return [T1, p1, p2, eta, T2s, AS.T(), w]


def train(AS, fluid, T1, Tcool, p1, p2, N, eta, Tmax):
    """A compressor of N stages with the same pressure ratio and a cooler to Tcool after every stage, with CoolProp only."""
    ratio = (p2 / p1) ** (1.0 / N); T, p, work, heat, hot = T1, p1, 0.0, 0.0, 0.0
    for k in range(1, N + 1):
        pout = p2 if k == N else p1 * ratio ** k
        if liquid(fluid, T, p): return None
        try: T2, w = stage(AS, T, p, pout, eta)[5:7]
        except ValueError: return None          # CoolProp does not search far above the range of an equation
        if T2 > Tmax: return None
        hot = max(hot, T2); work += w; p = pout
        if T2 > Tcool:
            if liquid(fluid, Tcool, pout): return None
            AS.update(CoolProp.PT_INPUTS, pout, T2); h2 = AS.hmass()
            AS.update(CoolProp.PT_INPUTS, pout, Tcool); heat += h2 - AS.hmass(); T = Tcool
        else: T = T2
    return [T1, Tcool, p1, p2, N, eta, work, heat, hot]


eos, ref = {}, {"program": "CoolProp " + CoolProp.__version__, "backend": "HEOS", "units": "K, Pa, mol/m3, J/mol, J/(mol K), J/kg",
            "columns": {"states": "T, p, density, enthalpy, entropy", "stages": "T1, p1, p2, isentropic efficiency, outlet T at the entropy of the inlet, outlet T, work",
                        "trains": "T1, T after the coolers, p1, p2, stages, isentropic efficiency, work, heat given off, highest outlet T",
                        "saturation": "T, vapour pressure, density of the saturated vapour", "isothermal_hydrogen": "T, p1, p2, work"}, "gases": {}}
for key, fluid, formula in GASES:
    g = terms(key, fluid); g["name"] = fluid; g["formula"] = formula; eos[key] = g
    AS = CoolProp.AbstractState("HEOS", fluid)
    states, stages = [], []
    Ts = [T for T in (273.15, 288.15, 300.0, 313.15, 333.15, 373.15, 450.0, 600.0, 800.0, 950.0) if T <= g["Tmax"]]
    ps = [p for p in (1.0e4, 1.0e5, 5.0e5, 2.0e6, 5.0e6, 1.0e7, 2.0e7, 3.5e7, 5.0e7, 7.0e7, 9.0e7, 1.0e8) if p <= g["pmax"]]
    if key == "carbon-dioxide":          # more states around the critical point (304.13 K, 73.8 bar)
        Ts += [304.2, 305.0, 308.15, 320.0]; ps += [6.0e6, 7.0e6, 7.4e6, 7.5e6, 8.0e6, 1.5e7]
    for T, p in itertools.product(sorted(Ts), sorted(ps)):
        if liquid(fluid, T, p): continue
        AS.update(CoolProp.PT_INPUTS, p, T)
        states.append([T, p, AS.rhomolar(), AS.hmolar(), AS.smolar()])
    for T1, p1, ratio, eta in itertools.product((273.15, 300.0, 313.15, 333.15), (1.0e5, 1.0e6, 2.0e6, 5.0e6, 1.0e7, 2.0e7, 3.5e7), (1.5, 2.0, 3.0, 4.0), (1.0, 0.75)):
        p2 = p1 * ratio
        if p2 > g["pmax"] or liquid(fluid, T1, p1): continue
        row = stage(AS, T1, p1, p2, eta)
        if row[5] <= g["Tmax"]: stages.append(row)
    trains = [t for t in (train(AS, fluid, T1, Tcool, p1, p2, N, eta, g["Tmax"])
                          for (T1, Tcool), (p1, p2), N, eta in itertools.product(((300.0, 300.0), (333.15, 313.15), (288.15, 308.15)),
                              ((1.0e5, 3.0e6), (2.0e6, 3.5e7), (2.0e6, 7.0e7), (1.0e5, 1.5e7), (5.0e6, 1.0e8)), (2, 3, 5), (0.56, 0.8, 1.0))) if t]
    ref["gases"][key] = {"states": states, "stages": stages, "trains": trains}
    if "sat" in g:
        ref["gases"][key]["saturation"] = [[T, CP.PropsSI("P", "T", T, "Q", 1, fluid), CP.PropsSI("Dmolar", "T", T, "Q", 1, fluid)] for T in (273.15, 280.0, 288.15, 293.15, 298.15, 300.0, 302.0, 303.5)]

# isothermal compression of hydrogen at 300 K, the cases of the record 9013 of the US Department of Energy: w = dh - T ds
AS = CoolProp.AbstractState("HEOS", "Hydrogen")
iso = []
for p1, p2 in ((2.0e6, 3.5e7), (2.0e6, 4.4e7), (2.0e6, 7.0e7), (2.0e6, 8.8e7), (101325.0, 2.0e6)):
    AS.update(CoolProp.PT_INPUTS, p1, 300.0); h1, s1 = AS.hmass(), AS.smass()
    AS.update(CoolProp.PT_INPUTS, p2, 300.0); h2, s2 = AS.hmass(), AS.smass()
    iso.append([300.0, p1, p2, (h2 - h1) - 300.0 * (s2 - s1)])
ref["isothermal_hydrogen"] = iso

n_states, n_stages, n_trains = (sum(len(v[k]) for v in ref["gases"].values()) for k in ("states", "stages", "trains"))
json.dump({"source": "CoolProp " + CoolProp.__version__ + ", fluid files", "gases": eos}, open(sys.argv[1], "w"), separators=(",", ":"))
json.dump(ref, open(sys.argv[2], "w"), separators=(",", ":"))
print(f"{len(eos)} gases, {n_states} states, {n_stages} stages, {n_trains} compressors, {len(iso)} isothermal cases")
