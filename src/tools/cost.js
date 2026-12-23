// Levelized cost: what a unit of output costs when the investment of a plant is spread over its lifetime.
// No page code lives here, so the tests can load it.
//
// The definitions are those of
//  - the documentation of the Simple Levelized Cost of Energy Calculator of the National Laboratory of the Rockies,
//    https://www.nlr.gov/analysis/tech-lcoe-documentation (capital recovery factor, and the cost per unit of energy);
//  - PyPSA, function pypsa.costs.annuity, and PyPSA-Eur, scripts/process_cost_data.py, which turn the cost table that
//    this page reads (PyPSA technology-data) into yearly costs in the same way.
import {reaction} from "./equilibrium.js";
import {SPECIES} from "./thermo.js";

// The share of an investment to pay in each of n years at the rate r, so that the payments, discounted to today,
// are worth the investment: r / (1 - (1 + r)^-n). At r = 0 it is 1 / n. Written with expm1 and log1p so that a rate
// close to zero loses no digits.
export function annuity(r, n) {
  if (!(n > 0) || !Number.isFinite(n)) throw new RangeError("the lifetime must be a number of years above zero");
  if (!(r > -1) || !Number.isFinite(r)) throw new RangeError("the rate must be a number above -1");
  return r === 0 ? 1 / n : r / -Math.expm1(-n * Math.log1p(r));
}

// Lower heating value of hydrogen in kWh per kg: the heat of H2 + 1/2 O2 -> H2O (gas) at 25 °C per kg of hydrogen,
// from the thermodynamic data of the equilibrium tool (GRI-Mech 3.0): kJ/mol over g/mol is MJ/kg, and 3.6 MJ are 1 kWh.
export const LHV_H2 = -reaction({H2: -1, O2: -0.5, H2O: 1}, 298.15).dH / SPECIES.H2.M / 3.6;

// Cost of one MWh of output, in the money of the inputs.
//   investment   per kW of capacity (for a plant that converts energy: per kW of its input)
//   fom          fixed operation and maintenance per year, as a share of the investment
//   vom          variable operation and maintenance per MWh of output
//   lifetime     years over which the investment is paid
//   rate         discount rate per year
//   hours        full-load hours per year: energy of the year divided by the capacity
//   efficiency   output per unit of input (1 for wind and sun: their capacity is counted at the output)
//   price        price of the input per MWh (0 for wind and sun)
export function levelized({investment, fom = 0, vom = 0, lifetime, rate, hours, efficiency = 1, price = 0}) {
  for (const [name, v] of Object.entries({investment, fom, vom, price})) if (!(v >= 0) || !Number.isFinite(v)) throw new RangeError(`${name} must be zero or above`);
  if (!(hours > 0) || hours > 8784) throw new RangeError("the full-load hours must be above zero and not more than the hours of a year");
  if (!(efficiency > 0) || !Number.isFinite(efficiency)) throw new RangeError("the efficiency must be above zero");
  const a = annuity(rate, lifetime), out = hours * efficiency / 1000;   // MWh of output per kW and year
  const capital = investment * a / out, fixed = investment * fom / out, input = price / efficiency;
  return {annuity: a, yearly: investment * (a + fom), output: out, capital, fixed, variable: vom, input, total: capital + fixed + vom + input};
}

// The inputs of `levelized` for one technology and one year of the cost table (assets/data/levelized-cost.json).
// A value that the table does not hold is zero for the variable cost and 1 for the efficiency, as PyPSA-Eur fills them.
export function fromTable(tech, i) {
  const v = p => (tech[p] ? tech[p].values[i] : null);
  return {investment: v("investment"), fom: (v("FOM") ?? 0) / 100, vom: v("VOM") ?? 0, lifetime: v("lifetime"), efficiency: v("efficiency") ?? 1, hours: v("hours")};
}
