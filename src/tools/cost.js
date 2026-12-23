// Levelized cost: what a unit of output costs when the investment of a plant is spread over its lifetime,
// for a source of electricity, for hydrogen from an electrolyzer and for ammonia made from that hydrogen.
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
// Lower heating value of ammonia in MWh per tonne, from the same data: the heat of NH3 + 3/4 O2 -> 1/2 N2 + 3/2 H2O (gas)
// at 25 °C; kJ/mol over g/mol is GJ per tonne, and 3.6 GJ are 1 MWh. The page does not count with it: the data sheet of
// the ammonia plant states its own figure, and the checks compare the two.
export const LHV_NH3 = -reaction({NH3: -1, O2: -0.75, N2: 0.5, H2O: 1.5}, 298.15).dH / SPECIES.NH3.M / 3.6;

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

// Cost of one MWh of a product that a plant makes from inputs it buys, in the money of the inputs.
//   investment, fom, vom, lifetime, rate, hours   as in `levelized`, with the investment per kW of product
//   inputs       what the plant takes in: {name: {amount, price}}, the amount per MWh of product and the price per unit of amount
export function synthesis({investment, fom = 0, vom = 0, lifetime, rate, hours, inputs = {}}) {
  const plant = levelized({investment, fom, vom, lifetime, rate, hours}), bought = {};
  let input = 0;
  for (const [name, {amount, price}] of Object.entries(inputs)) {
    if (!(amount >= 0) || !Number.isFinite(amount) || !(price >= 0) || !Number.isFinite(price)) throw new RangeError(`amount and price of ${name} must be zero or above`);
    bought[name] = amount * price; input += bought[name];
  }
  return {...plant, inputs: bought, input, total: plant.capital + plant.fixed + plant.variable + input};
}

// What the ammonia plant of data sheet 103 of the Danish Energy Agency takes in, for year i of the cost data
// (`tech` is the entry "ammonia" of assets/data/levelized-cost.json). The data sheet gives hydrogen, electricity and
// ammonia as shares of the energy that goes in; divided by the share of the ammonia they are amounts per MWh of ammonia.
//   hydrogen      MWh of hydrogen per MWh of ammonia, both at the lower heating value
//   synthesis     MWh of electricity per MWh of ammonia for the compressors and the refrigeration of the synthesis
//   air           MWh of electricity per MWh of ammonia for the air separation unit that makes the nitrogen (0 without it)
//   markup        factor on the investment for the air separation unit, which the data sheet leaves out (1 without it)
//   tonne         MWh of ammonia in a tonne, as the data sheet counts it
export function ammoniaNeeds(tech, i, asu = true) {
  const n = k => tech.needs[k].values[i], tonne = n("energy") / 3.6, synthesis = n("electricity") / n("ammonia"), air = asu ? n("asu") * n("nitrogen") / tonne : 0;
  return {hydrogen: n("hydrogen") / n("ammonia"), synthesis, air, electricity: synthesis + air, markup: asu ? n("markup") : 1, nitrogen: n("nitrogen"), tonne};
}

// From a source of electricity through the electrolyzer to ammonia, every step with the cost data of year i (`D` is
// assets/data/levelized-cost.json). The electrolyzer and the ammonia plant run in the full-load hours of the source:
// as if each were as large as the step before it at full output and took all of it. Nothing is stored on the way.
//   power, hydrogen, ammonia   the three steps, each per MWh of its own product
//   electricity                MWh of electricity per MWh of ammonia, all steps together
//   from                       where the cost of a MWh of ammonia comes from; the three parts add up to ammonia.total
export function chain(D, source, i, rate, asu = true) {
  const S = fromTable(D.tech[source], i), E = fromTable(D.tech.electrolysis, i), A = fromTable(D.tech.ammonia, i), needs = ammoniaNeeds(D.tech.ammonia, i, asu);
  const power = levelized({...S, rate}), hydrogen = levelized({...E, rate, hours: S.hours, price: power.total});
  const ammonia = synthesis({...A, investment: A.investment * needs.markup, rate, hours: S.hours, inputs: {hydrogen: {amount: needs.hydrogen, price: hydrogen.total}, electricity: {amount: needs.electricity, price: power.total}}});
  const electricity = needs.hydrogen / E.efficiency + needs.electricity;
  return {power, hydrogen, ammonia, needs, electricity,
    from: {electricity: electricity * power.total, electrolyzer: needs.hydrogen * (hydrogen.capital + hydrogen.fixed + hydrogen.variable), plant: ammonia.capital + ammonia.fixed + ammonia.variable}};
}

// The inputs of `levelized` for one technology and one year of the cost table (assets/data/levelized-cost.json).
// A value that the table does not hold is zero for the variable cost and 1 for the efficiency, as PyPSA-Eur fills them.
export function fromTable(tech, i) {
  const v = p => (tech[p] ? tech[p].values[i] : null);
  return {investment: v("investment"), fom: (v("FOM") ?? 0) / 100, vom: v("VOM") ?? 0, lifetime: v("lifetime"), efficiency: v("efficiency") ?? 1, hours: v("hours")};
}
