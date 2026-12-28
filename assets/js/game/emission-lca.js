// Turconi, Boldrin & Astrup (2013), doi:10.1016/j.rser.2013.08.013,
// §4 and Table 2, upper section (electricity output, not fuel input).
// kg/MWh equals g/kWh. Multiply by 1000 for mg/kWh of NOx and SO2.
// Pairs are [low, high] for CO2e (g), NOx (mg), SO2 (mg) per kWh.
// Use hard coal, biomass for wood, and the same wind range on land and at sea.
const wind = [[3, 41], [20, 110], [20, 90]];
const factors = {
  water:   [[2, 20],     [4, 60],     [1, 30]],
  nuclear: [[3, 35],     [10, 40],    [3, 38]],
  wind,
  sea: wind,
  sun:     [[13, 190],   [150, 400],  [120, 290]],
  wood:    [[8.5, 130],  [80, 1700],  [30, 940]],
  gas:     [[380, 1000], [200, 3800], [10, 320]],
  oil:     [[530, 900],  [500, 1500], [850, 8000]],
  coal:    [[660, 1050], [300, 3900], [30, 6700]]
};
const kinds = Object.keys(factors);
const valid = n => Number.isFinite(n) && n >= 0;

// Hold primary domestic output fixed before curtailment. The review uses
// electricity supplied to the grid, with varying coverage of fuel, operation
// and infrastructure. The endpoints need not occur together in any plant.
// These are sensitivity cases, not statistical intervals or local air quality.
function ranges(power) {
  const {generation, total} = power ?? {};
  if (!valid(total) || !generation || Object.keys(generation).length !== kinds.length ||
      !kinds.every(k => valid(generation[k]))) return null;
  const sum = kinds.reduce((a, k) => a + generation[k], 0);
  if (Math.abs(sum - total) > 1e-12 * total) return null;
  const rows = [];
  for (const [i, key] of ["climate", "nox", "so2"].entries()) {
    if (!total) {
      rows.push({key, low:null, high:null, lowRate:null, highRate:null});
      continue;
    }
    const weighted = j => kinds.reduce((a, k) => a + generation[k] * factors[k][i][j], 0);
    // TWh × g/kWh ÷ 1000 gives Mt. TWh × mg/kWh ÷ 1000 gives kt.
    const a = weighted(0), b = weighted(1);
    const lowRate = a / total, highRate = b / total;
    if (!valid(lowRate) || !valid(highRate)) return null;
    rows.push({key, low:a / 1000, high:b / 1000, lowRate, highRate});
  }
  return rows;
}

// fossilLCA already applies JRC (2024), doi:10.2760/014585, Table 4.
// Direct and full are Mt CO2e. Their difference is an arithmetic residual.
// Each oil alternative uses the same energy once, alongside the other fuels.
const common = ["bituminous", "gas", "peat"];
const oil = ["heating", "diesel", "petrol"];
function alternatives(fossil) {
  if (!Array.isArray(fossil) || fossil.length !== common.length + oil.length) return null;
  const byKey = new Map();
  for (const row of fossil) {
    if (!row || byKey.has(row.key) || ![row.twh, row.direct, row.full].every(valid) ||
        row.direct > row.full) return null;
    byKey.set(row.key, row);
  }
  if (![...common, ...oil].every(k => byKey.has(k)) ||
      !oil.every(k => byKey.get(k).twh === byKey.get("heating").twh)) return null;
  const rows = [];
  for (const key of oil) {
    const sum = field => [...common, key].reduce((a, k) => a + byKey.get(k)[field], 0);
    const twh = sum("twh"), direct = sum("direct"), full = sum("full");
    if (![twh, direct, full].every(valid)) return null;
    rows.push({key, twh, direct, supply:full - direct, full});
  }
  return rows;
}

// The electricity and fuel comparisons overlap. Never add their results.
export function emissionLCA(power, fossil) {
  const electricity = ranges(power), fuels = alternatives(fossil);
  return electricity && fuels ? {electricity, fuels} : null;
}
