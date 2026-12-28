# Life-cycle comparisons for Mill to Molecule

## What the estimates represent

The question is how much environmental burden published reference systems would assign to the quantities of energy in a simulated plan. The factors stay fixed across game decades. They cannot reconstruct historical supply chains, actual plant vintages or future technology. The calculation does not allocate joint production between heat and electricity or follow individual fuels to their final uses.

The original 28 published tailored-plan replays yielded 560 decade rows and 28 full-period rows (1850–2049). The expanded [five-strategy design](methods70.md) now includes 70 labelled runs, 1,400 decade rows and 70 full-period rows. Use either the full row or its constituent decades. The separate [stress analysis](methods.md) replaces only the final turn and does not provide life-cycle estimates for the 7,168 detailed combinations.

**Only the signed national components sum to the game's net balance.** This balance includes fuels, imports, cement, agriculture and waste, baseline land fluxes and credits. Electricity and fuel references overlap with it and with each other. Keep each comparison separate. The game calculates warming independently from gas-specific trajectories.

## Electricity

For technology $i$, let $q_i$ be ten times the sum of its simulated annual generation rates over the selected turns, in TWh. Domestic primary generation $Q$ includes hydro, nuclear, onshore and offshore wind, solar PV, wood, gas, oil and coal. It includes exports and precedes pooled curtailment and budget limits. Exclude imports and electricity recovered from hydrogen. Reference systems supplying electricity to the grid are evaluated at this same volume, which can exceed electricity delivered to users.

For the technologies $C$ covered by a study and its factor $f_i$ per kWh, use

$$
Q_C = \sum_{i\in C} q_i,\qquad
\text{coverage}=100 Q_C/Q,\qquad
I_C=\frac{\sum_{i\in C} q_i f_i}{Q_C}.
$$

With factors in g CO₂e/kWh, the total in Mt CO₂e is $Q_C I_C/1000$. With factors in mg/kWh the same divisor gives kt. Coverage is undefined if $Q=0$. Both intensity and total are blank if $Q_C=0$. A missing technology contributes no assumed zero to the average. Combine decades by their covered energy rather than averaging rates.

### Published factors and scope

- **NREL (2021)**, [*Life Cycle Greenhouse Gas Emissions from Electricity Generation: Update*, NREL/FS-6A50-80580, Table 1, p. 3](https://www.nrel.gov/docs/fy21osti/80580.pdf#page=3). Full-life medians in the order of the nine technologies above are 21, 13, 13, 13, 43, 52, 486, 840 and 1,001 g CO₂e/kWh. Wind shares a single factor, biomass represents wood and nuclear refers to light-water reactors. Stage medians come from different samples and cannot be summed.
- **Karl, Maslesa & Birkved (2019)**, [doi:10.1016/j.dib.2019.01.032](https://doi.org/10.1016/j.dib.2019.01.032), [Table 1, printed p. 4](https://backend.orbit.dtu.dk/ws/portalfiles/portal/169760475/1_s2.0_S2352340919300332_main.pdf#page=5). We selected and rescaled the source and exchange columns under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The Danish study uses openLCA and ecoinvent 3.3. We use seven domestic columns, excluding hydro and nuclear, and keep the 18 impact indicators separate. For each TWh, kg/kWh gives Mt, m³/kWh gives km³, and m²/kWh or m²·year/kWh requires a multiplier of 1,000 for km² or km²·year. Toxicity and depletion indicators express potential impacts. They cannot establish local exposure or withdrawals.
- **UNECE (2022)**, [*Integrated Life-cycle Assessment of Electricity Sources*, corrected Table 13, §7.2.1, p. 67](https://unece.org/sites/default/files/2022-07/LCA_0708_correction.pdf#page=84). The comparison uses European 2020 pulverised hard coal, combined-cycle gas, ground-mounted polycrystalline silicon PV, onshore wind and steel-foundation offshore wind, plus a global nuclear average. A separate comparison holds just coal and gas electricity fixed with and without carbon capture and storage. For each TWh, mg P equivalent/kWh gives tonnes P equivalent, land-quality points/kWh give billions of points, L/kWh gives million m³ of dissipated water and µg Sb equivalent/kWh gives kg Sb equivalent. Land-quality points measure a different quantity from land area. The water metric also differs from Karl's depletion indicator.
- **Turconi, Boldrin & Astrup (2013)**, [doi:10.1016/j.rser.2013.08.013](https://doi.org/10.1016/j.rser.2013.08.013), §4, upper part of Table 2. Use the electricity-output rows in kg/MWh, numerically equal to g/kWh. Multiply by 1,000 for mg NOₓ or SO₂ per kWh. We use hard coal, biomass for wood and a shared wind range. These are literature ranges with variable coverage of fuel provision, operations and infrastructure. Their endpoints can come from different plants. They provide sensitivity cases without assigning probabilities. NOₓ and SO₂ mass emissions differ from impact equivalents and ambient concentrations.

For the original 28 tailored-plan full-period rows, NREL and Turconi cover all primary output. Karl covers 20.23–100% and UNECE covers 86.96–99.35%. The capture comparison covers 0–23.08%. Across all 70 full-period runs, the Danish study covers 20.23–100% and UNECE covers 76.20–99.35%. Coverage measures energy represented, without certifying completeness of the underlying life-cycle inventory.

### Comparing two plans with common factors

For each Turconi indicator, allow every technology's factor to vary over its published interval $[L_i,U_i]$, holding it common to the two plans. Pool both wind types first. Let $d_i$ be early minus late generation shares for an intensity comparison, or early minus late TWh divided by 1,000 for a comparison of Mt or kt. Then the exact lower and upper limits on the paired difference under these assumptions are

$$
\sum_i \min(d_i L_i,d_i U_i)
\quad\text{and}\quad
\sum_i \max(d_i L_i,d_i U_i).
$$

Each term is linear in its factor, so its extreme occurs at an endpoint. This calculation allows all combinations of technology factors. If the upper limit is negative, the early value is lower throughout that set. An interval containing zero leaves the ranking unresolved. Subtracting two all-low estimates generally misses these limits.

## Imports and fuels

- **Electricity exchange.** Apply Karl's continental and Nordic columns separately to $10\sum_{t,g}\max(0,\mathrm{imports}_{tg}-\mathrm{exports}_{tg})$, using annual TWh by turn $t$ and grid $g$. Their climate factors are 0.648 and 0.0278 kg CO₂e/kWh respectively. The two origins are alternative assumptions about the same imports. The expanded climate columns repeat the original import estimates. No supplier mix is inferred.
- **Fossil fuels.** Bastos, Monforti-Ferrario & Melica (JRC, 2024), [doi:10.2760/014585](https://doi.org/10.2760/014585), Table 4. Multiply post-budget fuel energy in TWh by t CO₂e/MWh on a net calorific basis to obtain Mt CO₂e. Each alternative includes bituminous coal, gas and peat, then assigns all oil to exactly one product (heating oil, diesel or petrol). Full emissions include direct emissions. Supply equals full minus direct, computed from the published rounded factors. Fuel consumed by power plants is included.
- **Marine fuels.** Ha et al. (2026, online 2025), [doi:10.1016/j.rser.2025.116219](https://doi.org/10.1016/j.rser.2025.116219), §§2.1 and 3.1, Eq. 20 and Table 13. For main fuel alone on ships below 200,000 DWT, add well-to-tank and tank-to-wake factors in g CO₂e/MJ of lower heating value. Multiply by TWh and 0.0036 to obtain Mt CO₂e. Compare Australian 2022 and projected global 2050 electricity separately for an Australia–South Korea supply route. The references are PEM hydrogen, ammonia from alkaline electrolysis with cryogenic air separation, and methanol from PEM electrolysis and direct air capture. The methanol case credits air-derived carbon against combustion. Pilot fuel, ship construction and new production infrastructure are excluded. Because hydrogen feeds other products, adding these product cases would double count energy.

The original calculations are in `lifecycle.js`, `power-lca.js` and `fuel-lca.js` under `assets/js/game/`. The extension adds Turconi ranges and the three JRC fuel combinations in `emission-lca.js`, and the two 18-indicator import cases in `importImpacts` in `power-lca.js`. All are post-processing calculations. None changes the game state, score or warming.
