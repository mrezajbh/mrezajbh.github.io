// The formulas behind the eight experiments of the engineer's desk (game-desk.html). Nothing is fitted here; the sources stand on the page.
import {reaction, equilibrium, R} from "../tools/equilibrium.js";
import {minWork, BETZ, RHO_AIR, Erev, DH_H2O_LIQ} from "../bench/models.js";
export const F = 96485.33212, KELVIN = 273.15, DEGREE_DAYS = 2906, M_H2 = 2.01588, M_CO = 28.0101, M_CO2 = 44.0095;
const WATER = {H2O: -1, H2: 1, O2: 0.5}, SPLIT = {CO2: -1, CO: 1, O2: 0.5}, SHIFT = {CO2: -1, H2: -1, CO: 1, H2O: 1};
export const DH = {h2: -reaction({H2: -1, O2: -0.5, H2O: 1}, 298.15).dH, co2: reaction(SPLIT, 298.15).dH, shift: reaction(SHIFT, 298.15).dH};   // kJ/mol at 25 °C, all as gases

// a rotor in the wind: v in m/s, D in m, a = share of its speed that the air has lost at the rotor; megawatts
export function wind({v, D, a}) {
  const P0 = 0.5 * RHO_AIR * Math.PI / 4 * D * D * v ** 3 / 1e6, cp = 4 * a * (1 - a) ** 2;
  return {P0, cp, P: P0 * cp, most: P0 * BETZ, after: v * (1 - 2 * a)};
}
// heat into power between two temperatures (°C): the limit of Carnot, and an ideal engine that gives as much power as it can (Curzon and Ahlborn)
export function engine({hot, cold}) {
  const r = (cold + KELVIN) / (hot + KELVIN), full = 1 - Math.sqrt(r);
  return {carnot: 1 - r, full, waste: (1 - full) / full};
}
// one layer of insulation: d in m, l in W/(m K); W and kWh a year for each square metre
export function wall({d, l}) {
  const res = d / l, year = x => 24 * DEGREE_DAYS / 1000 / (x / l);
  return {res, now: 20 / res, year: year(d), next: year(d) - year(d + 0.01)};
}
// a heat pump that reaches a share of the ideal; temperatures in °C
export function heatpump({out, water, share}) {
  const lift = water - out, carnot = (water + KELVIN) / lift;
  return {lift, carnot, cop: share * carnot};
}
// an electrolyser cell at 1 atm: liquid water below 100 °C, steam above; kWh for each kilogram of hydrogen
export function cell({T, U}) {
  const steam = T >= 100, K = T + KELVIN, r = steam ? reaction(WATER, K) : null, per = 2 * F / (M_H2 / 1000) / 3.6e6;
  const least = steam ? r.dG * 1000 / 2 / F : Erev(K), neutral = (steam ? r.dH : DH_H2O_LIQ) * 1000 / 2 / F;
  return {steam, least, neutral, power: U * per, heat: (U - neutral) * per, share: DH.h2 / (2 * F * U / 1000)};
}
export const EVAPORATION = (DH_H2O_LIQ - DH.h2) / M_H2 / 3.6;          // kWh for each kilogram of hydrogen: water to steam at 25 °C
// ammonia or methanol at equilibrium: T in °C, p in bar, ideal gases
export function balance({kind, T, p}) {
  const nh3 = kind === "nh3", r = equilibrium({T: T + KELVIN, p, feed: nh3 ? {N2: 1, H2: 3} : {CO2: 1, H2: 3}, species: nh3 ? ["N2", "H2", "NH3"] : ["CO2", "H2", "CH3OH", "H2O", "CO"]});
  return {share: nh3 ? r.x.NH3 : r.x.CH3OH, used: nh3 ? 1 - r.n.N2 : r.n.CH3OH};
}
// CO2 out of a gas: x share of CO2, take = part of it that is taken out, good = share of the ideal; 99% pure CO2, 25 °C
export function air({x, take, good}) {
  const w = minWork({y: x, capture: take, purity: 0.99});
  return {mol: w.perMol, least: w.kWhPerT, real: w.kWhPerT / good, gas: 1e6 / M_CO2 / (x * take) * R * 298.15 / 101325};
}
// CO from CO2: a plasma that splits a share X with an energy input sei (eV for each molecule) against an electrolyser (efficiency el) with the reverse shift reaction
export function plasma({X, sei, el}) {
  const kJ = sei * F / 1000, eta = X * DH.co2 / kJ, other = DH.h2 / el + DH.shift, kWh = k => k / M_CO / 3.6;
  return {eta, own: kWh(DH.co2 / eta), other: kWh(other), even: DH.co2 / other};
}
export {BETZ};
