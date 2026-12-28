// Independent comparisons for the same amount of each energy carrier.
// The game does not trace a molecule from source to end use. These cases are
// alternatives, never components of the national or electricity inventories.
//
// Ha et al., Renewable and Sustainable Energy Reviews 226 (2026), online 2025,
// doi:10.1016/j.rser.2025.116219. §2.1 scope, §3.1 grid cases and
// Table 13, <200,000 DWT, main fuel alone. Columns are well-to-tank and
// tank-to-wake g CO2e / MJ of main fuel (lower heating value, Eq. 20).
// Australia to South Korea. Australian grid in 2022, projected global grid
// proxy in 2050. The methanol case assigns zero combustion CO2 to air-derived
// carbon. Excludes pilot fuel, ship construction and new production infrastructure.
const marine = [
  ["hydrogen", "PEM",       281.73, 1,   35.77, 1],
  ["ammonia",  "ALK-Cryo", 273.87, 7.1, 35.21, 0.04],
  ["efuel",    "PEM-DAC",  393.95, 0.2, 43.03, 0.2]
];
function scenario(year, twh, supply, use) {
  const intensity = supply + use;
  // 1 TWh = 3.6e9 MJ and 1 Mt = 1e12 g.
  return {year, supply, use, intensity, total: twh * (intensity * 0.0036)};
}

// Exactly one energy flow per required key. Other indicators in the report
// can use different units and may legitimately be unavailable.
function energy(report, keys) {
  if (!Array.isArray(report?.flows)) return null;
  const wanted = new Set(keys), amounts = new Map();
  for (const flow of report.flows) {
    if (typeof flow?.key !== "string") return null;
    const {key, value, unit} = flow;
    if (!wanted.has(key)) continue;
    if (amounts.has(key) || unit !== "TWh" || !Number.isFinite(value) || value < 0) return null;
    amounts.set(key, value);
  }
  return amounts.size === wanted.size ? amounts : null;
}

export function fuelLCA(report) {
  const amounts = energy(report, ["power", ...marine.map(([key]) => key)]);
  if (!amounts) return null;
  const netImports = amounts.get("power");
  const fuels = marine.map(([key, route, a, b, c, d]) => {
    const twh = amounts.get(key);
    return {key, route, twh, cases:[scenario(2022,twh,a,b),scenario(2050,twh,c,d)]};
  });
  if (fuels.some(f => f.cases.some(c => !Number.isFinite(c.total)))) return null;
  // Karl et al. (2019), doi:10.1016/j.dib.2019.01.032, Table 1, exchange
  // columns in kg CO2e/kWh. Apply each separately to the game’s positive
  // net imports by grid. 1 kg/kWh × 1 TWh = 1 Mt. No trade mix inference.
  const trade = {netImports, nordic:netImports * 0.0278, continental:netImports * 0.648};
  if (!Number.isFinite(trade.nordic) || !Number.isFinite(trade.continental)) return null;
  return {fuels, trade};
}

// Bastos, Monforti-Ferrario & Melica (JRC, 2024), doi:10.2760/014585,
// Table 4. Fuel energy on a net calorific basis, t CO2e per MWh.
// The second factor already includes the first. Oil products are alternatives.
const reference = [
  ["coal", "bituminous", 0.342, 0.392],
  ["gas", "gas", 0.202, 0.261],
  ["peat", "peat", 0.383, 0.388],
  ["oil", "heating", 0.268, 0.340],
  ["oil", "diesel", 0.268, 0.349],
  ["oil", "petrol", 0.250, 0.333]
];
export function fossilLCA(report) {
  const amounts = energy(report, reference.map(([fuel]) => fuel));
  if (!amounts) return null;
  const rows = [];
  for (const [fuel, key, direct, full] of reference) {
    const twh = amounts.get(fuel);
    const row = {key, twh, direct:twh * direct, full:twh * full};
    if (!Number.isFinite(row.direct) || !Number.isFinite(row.full)) return null;
    rows.push(row);
  }
  return rows;
}
