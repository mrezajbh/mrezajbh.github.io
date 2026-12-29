// The national inventory and the independent reference cases have overlapping
// boundaries. Keep them separate, including in the data returned to the view.
import { A, KINDS, N, YEAR, result } from "./engine.js";
import { G } from "./data.js";
import { powerLCA } from "../../../../assets/js/game/power-lca.js";
import { fuelLCA, fossilLCA } from "../../../../assets/js/game/fuel-lca.js";

const sum = (items, read) => items.reduce((total, item) => total + read(item), 0);
const duration = YEAR(1) - YEAR(0);
const item = (key, label, value, unit, note) => ({key, label, value, unit, note});
const percent = (part, whole) => whole > 0 ? 100 * part / whole : null;

// engine.step: s.built is indexed by technology, area and build decade. Existing
// mills are mechanical. Batteries, cables, heat and conversion plants are excluded.
// Only generators with fixed lifetimes across worlds are included. Never call
// enter() to look up historic lifetimes in the middle of someone else's game.
const generatorKinds = ["turbine", "coal", "oilst", "gasst", "woodst", "wind", "sea", "sun", "h2st", "nuclear"];
function generation(states, previous) {
  const complete = states[0].last.t === 0 || previous != null;
  return generatorKinds.map(kind => {
    const k = KINDS.indexOf(kind), life = G.plant[kind].life;
    const known = complete && Number.isInteger(life) && life > 0;
    let added = 0, retired = 0, prior = previous;
    for (const state of states) {
      const t = state.last.t;
      for (let a = 0; a < A; a++) {
        const offset = (k * A + a) * N;
        added += state.built[offset + t];
        // At expiry the engine keeps the entry but drops it from standing().
        // Before expiry a closure reduces the surviving vintage in place.
        if (known && prior) for (let b = Math.max(0, t - life); b < t; b++) {
          const i = offset + b;
          retired += prior.built[i] - (t - b === life ? 0 : state.built[i]);
        }
      }
      prior = state;
    }
    return {kind, added, retired: known ? retired : null};
  });
}

// Pass one completed engine state or consecutive states from code.replay's
// callback. The calendar interval is [start, end). State.log alone lacks
// fuel, population and gas detail, so a lone state covers only its last turn.
export function lifeCycle(input, previous = null) {
  const states = Array.isArray(input) ? input : [input];
  if (!states.length || !states[0]?.last) return null;
  const first = states[0], from = first.last.t;
  if (previous && (previous.t !== from || previous.world !== first.world)) return null;
  if (states.some((s, i) => s?.last?.t !== from + i || s.t !== from + i + 1 || s.world !== first.world)) return null;

  const start = YEAR(from), end = YEAR(from + states.length), years = end - start;
  const total = read => duration * sum(states, s => read(s.last));
  const millionPersonYears = total(r => r.pop), net = total(r => r.co2.net);
  // engine.step: only the signed components of R.co2 add to net. R.gases
  // is a second view of those emissions. R.warm and R.deg are different metrics.
  const row = (key, label, keys, note) =>
    item(key, label, total(r => sum(keys, k => r.co2[k])), "Mt CO₂e", note);
  const rows = [
    row("fuel", "Fuel use", ["coal","oil","gas","peat"], "Coal, oil, fossil gas and peat across all uses, including power generation."),
    row("imports", "Power and fertiliser imports", ["abroad","fertiliser"], "Power bought on balance in each grid and nitrogen fertiliser made abroad."),
    row("cement", "Cement production", ["cement"], "National process emissions. The game does not assign cement to individual plants."),
    row("other", "Farms, waste and other gases", ["farms","waste"], "Includes methane from biogas leaks and the game’s fluorinated gases."),
    row("land", "Baseline land balance", ["land"], "The game’s background balance for forests, fields and drained soils can have either sign."),
    row("credits", "Storage and land measures", ["stored","forest","char","wet","carbon"], "Includes stored CO₂, new forest, biochar, rewetting and retained solid carbon. Some reduce emissions without removing CO₂ from air.")
  ];

  const generators = generation(states, previous);
  const added = sum(generators, g => g.added);
  const retired = generators.every(g => g.retired !== null) ? sum(generators, g => g.retired) : null;
  const fuel = key => total(r => r.fuel[key] * r.f);
  const flows = [
    item("added", "Generating capacity built", added, "GW", "Gross additions, including replacements. Excludes mechanical mills, cables and storage."),
    item("retired", "Generating capacity retired", retired, "GW", retired == null
      ? "Early closures require the state immediately before this period."
      : "Expired and closed capacity, counted once when it leaves the fleet. Disposal impacts are unknown."),
    item("coal", "Coal", fuel("coal"), "TWh", "Fuel energy counted in the game’s emissions after budget limits."),
    item("oil", "Oil", fuel("oil"), "TWh", "Fuel energy after substitutions and budget limits."),
    item("gas", "Fossil gas", fuel("gas"), "TWh", "Fuel energy after biogas, straw gas and budget limits."),
    item("peat", "Peat", fuel("peat"), "TWh", "Includes the game’s emergency fuel substitution during wars."),
    item("power", "Imported electricity counted", total(r => r.fuel.net), "TWh", "Positive imports less exports, calculated separately for each grid and decade."),
    item("hydrogen", "Hydrogen produced", total(r => sum(r.grid, g => g.h2)), "TWh", "Hydrogen energy from electrolysis and methane splitting, including hydrogen used to make other products."),
    item("ammonia", "Ammonia produced", total(r => r.fuel.ammonia), "TWh", "Product energy before allocation to fertiliser and shipping."),
    item("efuel", "Synthetic fuel produced", total(r => r.fuel.efuel), "TWh", "Product energy after the game limits production to the available CO₂ supply."),
    item("ch4", "Methane", total(r => r.gases.ch4), "kt CH₄", "Already included in the greenhouse-gas balance as CO₂ equivalent."),
    item("n2o", "Nitrous oxide", total(r => r.gases.n2o), "kt N₂O", "Already included in the greenhouse-gas balance as CO₂ equivalent.")
  ];

  const areas = read => total(r => sum(r.area, read));
  const sustainability = [
    item("miss", "Electricity demand unmet", percent(total(r => r.power.miss), total(r => r.el)), "%",
      "Grid shortfall as a share of demand before budget limits. Excludes flexible surplus demand. Undefined with no demand."),
    item("heat", "Heating needs met", percent(areas(a => a.need.useful * a.cover.heat), areas(a => a.need.useful)), "%",
      "Weighted by each area’s useful heat demand after insulation. Includes budget and supply limits."),
    item("cost", "Energy bill per person per year", sum(states, s => s.last.total) / millionPersonYears, "€ (2025)",
      "Total game spending divided by person-years. The bill includes infrastructure and growth costs.")
  ];
  const gaps = [
    "The game does not trace the actual supply chains for fuels or equipment.",
    "Construction, maintenance, decommissioning and recycling are not inventoried for individual facilities.",
    "No product-level allocation, complete downstream use and disposal model, or checks on storage beyond this period.",
    "Power benchmarks cannot establish national water use, biodiversity loss or toxicity."
  ];
  const last = states[states.length-1];
  const outcome = from === 0 && last.t === N ? {goals:result(last).marks, warming:last.deg} : {};
  return {start, end, years, world:first.world, ...outcome, millionPersonYears, net, annualNet: net / years,
    perPerson: net / millionPersonYears, rows, flows, generators, sustainability, gaps,
    power:powerLCA(states), products:fuelLCA({flows}), fossil:fossilLCA({flows})};
}
/* made by a program from /assets/js/game/lifecycle.js, sha256 54f0ba40dc796983 */
