"""The heat of evaporation of methanol at 25 degrees C, for a check of the page "Levelized cost".

usage: coolprop_methanol.py <methanol-coolprop.json>        (needs CoolProp: pip install CoolProp==8.1.0)

The data sheet of the methanol plant counts 19.9 GJ in a tonne of methanol, which is a liquid. The thermodynamic data of
this site hold methanol as a gas only. The check takes the heat of burning the vapour from those data and subtracts the
heat of evaporation written here: the difference between the enthalpies of the saturated vapour and of the saturated
liquid at 298.15 K, from the equation of state that CoolProp holds for methanol (backend HEOS). Nothing is rounded here.

CoolProp names the source of that equation in its file CoolPropBibTeXLibrary.bib under the key that this script stores:
K. M. de Reuck and R. J. B. Craven, "Methanol: International Thermodynamic Tables of the Fluid State - 12", Blackwell
Scientific Publications, Oxford, 1993.

CoolProp: Bell, Wronski, Quoilin and Lemort, Ind. Eng. Chem. Res. 53 (2014) 2498, doi 10.1021/ie4033999."""
import sys, json
import CoolProp, CoolProp.CoolProp as CP

assert CoolProp.__version__ == "8.1.0", CoolProp.__version__
T, fluid = 298.15, "Methanol"
vapour, liquid = (CP.PropsSI("Hmolar", "T", T, "Q", q, fluid) for q in (1, 0))        # J/mol
out = dict(coolprop=CoolProp.__version__, fluid=fluid, source=CP.get_BibTeXKey(fluid, "EOS"), T=T, evaporation_kJ_per_mol=(vapour - liquid) / 1000,
           vapour_pressure_bar=CP.PropsSI("P", "T", T, "Q", 0, fluid) / 1e5, molar_mass_g_per_mol=1000 * CP.PropsSI("M", fluid))
json.dump(out, open(sys.argv[1], "w", encoding="utf-8"), indent=1)
print(out)
