// Separate same-output reference calculations for the game. No storage,
// world selection or calls into the simulation. No factor here is a game rule.
const primary = ["water", "nuclear", "wind", "sea", "sun", "wood", "gas", "oil", "coal"];
const fields = [...primary, "h2", "imp", "cur"];
const sum = (items, f) => items.reduce((x, item) => x + f(item), 0);

// NREL/FS-6A50-80580 (2021), Table 1, p. 3.
// https://www.nrel.gov/docs/fy21osti/80580.pdf#page=3
// Full life median followed by four display-only phase medians (upstream,
// combustion, non-combustion, downstream). Samples differ, so never sum phases.
// Wind covers land and sea. Biomass represents wood. Nuclear is light-water.
const nrel = {
  water:   [21,   "6.2", "—", "1.9", "0.004"],
  nuclear: [13,   "2.0", "—", "12",  "0.7"],
  wind:    [13,   "12",  "—", "0.74","0.34"],
  sea:     [13,   "12",  "—", "0.74","0.34"],
  sun:     [43,   "~28", "—", "~10", "~5"],
  wood:    [52,   "NR",  "—", "NR",  "NR"],
  gas:     [486,  "0.8", "389","71", "0.02"],
  oil:     [840,  "NR",  "NR","NR",  "NR"],
  coal:    [1001, "<5",  "1010","10","<5"]
};

// Karl, Maslesa & Birkved (2019), Table 1, p. 4, CC BY 4.0.
// https://doi.org/10.1016/j.dib.2019.01.032
// Check the superscripts in the original table image, not PDF text extraction:
// https://backend.orbit.dtu.dk/ws/portalfiles/portal/169760475/1_s2.0_S2352340919300332_main.pdf#page=5
// Selected openLCA / ecoinvent 3.3 columns in published order. Generic biomass
// stands in for wood. These are source-specific factors, not a 2017 grid mix.
// Each row gives key, indicator, numerator per kWh, period unit, multiplier
// for TWh × factor, then factors. 1 TWh = 10^9 kWh, 10^9 kg = 1 Mt,
// 10^9 m³ = 1 km³, and 10^9 m² = 1000 km². Keep impact categories separate.
const dkKeys = ["oil", "coal", "sun", "sea", "wind", "gas", "wood"];
const dk = [
  ["fossil", "Fossil depletion", "kg oil eq", "Mt oil eq", 1,
    [3.20e-1, 2.21e-1, 2.60e-2, 3.83e-3, 3.38e-3, 1.88e-1, 1.45e-2]],
  ["marine", "Marine eutrophication", "kg N eq", "Mt N eq", 1,
    [2.10e-4, 1.10e-4, 4.58e-5, 6.47e-6, 4.30e-6, 1.28e-5, 8.67e-5]],
  ["acid", "Terrestrial acidification", "kg SO₂ eq", "Mt SO₂ eq", 1,
    [1.23e-2, 2.37e-3, 6.20e-4, 8.13e-5, 6.51e-5, 2.20e-4, 1.60e-3]],
  ["radiation", "Ionizing radiation", "kg ²³⁵U eq", "Mt ²³⁵U eq", 1,
    [6.38e-2, 3.62e-3, 1.13e-2, 8.90e-4, 8.50e-4, 1.55e-3, 3.24e-3]],
  ["freshTox", "Freshwater ecotoxicity", "kg 1,4-DB eq", "Mt 1,4-DB eq", 1,
    [1.21e-3, 5.88e-3, 1.51e-2, 1.83e-3, 3.18e-3, 2.60e-4, 1.08e-3]],
  ["oxidants", "Photochemical oxidant formation", "kg NMVOC", "Mt NMVOC", 1,
    [4.14e-3, 1.05e-3, 4.00e-4, 5.97e-5, 5.54e-5, 3.60e-4, 1.77e-3]],
  ["landTox", "Terrestrial ecotoxicity", "kg 1,4-DB eq", "Mt 1,4-DB eq", 1,
    [9.42e-5, 6.42e-6, 1.80e-4, 2.54e-6, 1.84e-6, 2.02e-6, 7.82e-5]],
  ["marineTox", "Marine ecotoxicity", "kg 1,4-DB eq", "Mt 1,4-DB eq", 1,
    [1.86e-3, 5.64e-3, 1.38e-2, 1.66e-3, 2.79e-3, 5.10e-4, 1.25e-3]],
  ["climate", "Climate change", "kg CO₂e", "Mt CO₂e", 1,
    [9.68e-1, 1.04, 1.00e-1, 1.58e-2, 1.26e-2, 4.44e-1, 5.56e-2]],
  ["particles", "Particulate matter formation", "kg PM₁₀ eq", "Mt PM₁₀ eq", 1,
    [2.97e-3, 6.50e-4, 3.20e-4, 5.24e-5, 4.53e-5, 1.10e-4, 5.40e-4]],
  ["human", "Human toxicity", "kg 1,4-DB eq", "Mt 1,4-DB eq", 1,
    [6.58e-2, 2.34e-1, 1.52e-1, 1.84e-2, 1.53e-2, 7.06e-3, 1.11e-1]],
  ["metal", "Metal depletion", "kg Fe eq", "Mt Fe eq", 1,
    [5.13e-3, 3.59e-3, 2.91e-2, 1.17e-2, 8.61e-3, 2.64e-3, 5.13e-3]],
  ["transform", "Natural land transformation", "m²", "km²", 1000,
    [3.50e-4, 4.08e-5, 1.60e-5, 2.13e-6, 1.79e-6, 1.40e-4, 2.06e-5]],
  ["urban", "Urban land occupation", "m²·yr", "km²·yr", 1000,
    [1.57e-3, 8.42e-3, 1.14e-3, 1.90e-4, 1.05e-3, 3.00e-4, 2.14e-2]],
  ["water", "Water depletion", "m³", "km³", 1,
    [2.69e-1, 2.17e-1, 1.61, 1.05e-1, 6.80e-2, 1.48e-1, 6.20e-2]],
  ["freshwater", "Freshwater eutrophication", "kg P eq", "Mt P eq", 1,
    [1.97e-5, 3.70e-4, 9.20e-5, 1.03e-5, 8.95e-6, 6.43e-6, 3.87e-5]],
  ["ozone", "Ozone depletion", "kg CFC-11 eq", "Mt CFC-11 eq", 1,
    [1.72e-7, 3.40e-9, 2.12e-8, 1.25e-9, 1.13e-9, 4.43e-8, 9.41e-8]],
  ["agriculture", "Agricultural land occupation", "m²·yr", "km²·yr", 1000,
    [2.43e-3, 1.31e-2, 7.83e-3, 6.10e-4, 5.00e-4, 8.30e-4, 2.31]]
];

// Adapted from Karl, Maslesa & Birkved (2019), Table 1, doi:10.1016/j.dib.2019.01.032
// (CC BY 4.0, https://creativecommons.org/licenses/by/4.0/). Pair the columns
// [Exchange Continent, Exchange Nordics] by indicator and scale to period totals.
const exchange = {
  fossil:      [1.69e-1, 7.30e-3],
  marine:      [2.10e-4, 3.99e-6],
  acid:        [9.60e-4, 8.13e-5],
  radiation:   [1.29e-1, 1.04e-2],
  freshTox:    [1.39e-2, 2.90e-4],
  oxidants:    [7.10e-4, 6.45e-5],
  landTox:     [1.76e-5, 1.38e-6],
  marineTox:   [1.32e-2, 2.70e-4],
  climate:     [6.48e-1, 2.78e-2],
  particles:   [3.60e-4, 5.21e-5],
  human:       [4.99e-1, 7.30e-3],
  metal:       [1.22e-2, 2.79e-3],
  transform:   [4.10e-5, 1.59e-5],
  urban:       [2.71e-3, 2.70e-4],
  water:       [2.22,    1.32],
  freshwater:  [8.50e-4, 7.17e-6],
  ozone:       [3.79e-8, 3.46e-9],
  agriculture: [6.04e-2, 9.68e-3]
};

// Two alternative origins for the same positive net imports (TWh).
export function importImpacts(netImports) {
  if (!Number.isFinite(netImports) || netImports < 0) return null;
  const column = i => dk.map(([key,,, totalUnit, scale]) => ({
    key, value: netImports * exchange[key][i] * scale, totalUnit
  }));
  const continental = column(0), nordic = column(1);
  if ([...continental, ...nordic].some(row => !Number.isFinite(row.value))) return null;
  return {continental, nordic};
}

// UNECE, Integrated Life-cycle Assessment of Electricity Sources (2022),
// §7.2.1, Table 13, EUR 2020, July correction. Nuclear is a global average.
// https://unece.org/sites/default/files/2022-07/LCA_0708_correction.pdf#page=84
// Hard coal PC, natural gas combined cycle, ground-mounted poly-Si,
// steel-foundation offshore wind. Land quality points and antimony equivalents
// are characterised indicators. Dissipated water differs from DK depletion.
const euKeys = ["coal", "gas", "nuclear", "sun", "wind", "sea"];
const climate = ["climate", "Climate change", "g CO₂e", "Mt CO₂e", 0.001];
const eu = [
  [...climate, [1000, 430, 5.1, 37, 12, 13]],
  ["freshwater", "Freshwater eutrophication", "mg P eq", "t P eq", 1, [490, 20, 5.8, 28, 6.7, 6.8]],
  ["land", "Land use", "points", "billion points", 1, [2.4, 0.2, 0.058, 1.9, 0.11, 0.099]],
  ["water", "Dissipated water", "L", "million m³", 1, [2.9, 1.2, 2.4, 0.58, 0.18, 0.16]],
  ["minerals", "Minerals and metals", "µg Sb eq", "kg Sb eq", 1, [520, 240, 330, 4500, 680, 990]]
];
// Same two reference technologies with carbon capture and storage. This
// sensitivity applies to coal and gas electricity only, never to the full mix.
const withCapture = [[370, 130], [690, 24], [3.4, 0.24], [5.1, 2.00], [780, 310]];
const ccs = eu.map((row, i) => [...row.slice(0, 5), withCapture[i]]);
const thermal = eu.map(row => [...row.slice(0, 5), row[5].slice(0, 2)]);

// The only common denominator is domestic primary generation (TWh).
// Unknown burdens receive no factor and no weight, even for partial coverage.
function assess(generation, total, keys, indicators, phases) {
  const rows = keys.map((key, j) => {
    const row = {key, twh: generation[key], factors: indicators.map(x => x[5][j])};
    if (phases) row.stages = phases[key].slice(1);
    return row;
  });
  const covered = sum(rows, row => row.twh);
  const coverage = total > 0 ? Math.min(1, covered / total) * 100 : null;
  const impacts = indicators.map(([key, label, numerator, totalUnit, scale], i) => {
    const weighted = sum(rows, row => row.twh * row.factors[i]);
    const intensity = covered > 0 ? weighted / covered : null;
    const value = covered > 0 ? weighted * scale : null;
    return {key, label, unit: numerator + "/kWh", intensity, value, totalUnit};
  });
  return {covered, coverage, rows, impacts};
}

// Pass one completed state or the consecutive states from code.replay.
// R.power records annual TWh BEFORE pooled curtailment and budget limits.
// A comparison asks what reference plants supplying an equal quantity to
// the grid would imply. No allocation of CHP heat or matching of historical
// plant vintages. Do not add these results to one another or to national GHGs.
export function powerLCA(input) {
  const states = Array.isArray(input) ? input : [input];
  const start = states[0]?.last?.t;
  if (!Number.isInteger(start) || start < 0) return null;
  const amounts = Object.fromEntries(fields.map(k => [k, 0]));
  for (const [i, state] of states.entries()) {
    if (state?.last?.t !== start + i || state.t !== start + i + 1 ||
        state.world !== states[0].world) return null;
    for (const k of fields) {
      const rate = state.last.power?.[k];
      if (!Number.isFinite(rate) || rate < 0) return null;
      amounts[k] += 10 * rate;
      if (!Number.isFinite(amounts[k])) return null;
    }
  }
  const {h2: hydrogen, imp: imports, cur: curtailed, ...generation} = amounts;
  const total = sum(primary, key => generation[key]);
  if (!Number.isFinite(total)) return null;
  const report = {
    total, generation, hydrogen, imports, curtailed,
    nrel: assess(generation, total, primary, [[...climate, primary.map(k => nrel[k][0])]], nrel),
    denmark: assess(generation, total, dkKeys, dk),
    unece: assess(generation, total, euKeys, eu),
    thermal: assess(generation, total, ["coal", "gas"], thermal),
    ccs: assess(generation, total, ["coal", "gas"], ccs)
  };
  for (const method of [report.nrel, report.denmark, report.unece, report.thermal, report.ccs]) {
    if (!Number.isFinite(method.covered) || method.impacts.some(x =>
      x.value !== null && (!Number.isFinite(x.value) || !Number.isFinite(x.intensity)))) return null;
  }
  return report;
}

