# Stress tests of 28 published plans

## Design and estimand

For each of 14 game worlds, we compared two published computer plans. The early plan can choose from 1850. The late plan follows the game's historical policy in that world through 2019 and can choose from 2020. Each plan spans 20 ten-year turns. The two plans can differ in many decisions, so their contrast cannot isolate the effect of starting earlier. No plan was reoptimised for a shock.

The unit of analysis is a **world, plan and combination of shocks**. We enumerated all 256 combinations of eight binary switches, including the case with every switch off, for each plan. This gives 14 × 2 × 256 = 7,168 final-turn evaluations. Counts describe coverage of this design. Worlds share rules and histories, and switch settings can produce identical outcomes. The counts carry no frequency weights, independence assumption or probability interpretation.

## Final-turn replay

The public inputs are `assets/data/game-worlds.json` (early, `worlds`) and `assets/data/game-robust.json` (late, `late.worlds` followed by `later.worlds`). Each entry supplies the encoded orders and world. We used rules version 2 from revision `d07561cbd623654c3386adc6f07e7ff18207761f`. All game module names below refer to `assets/js/game/`.

For each plan we retained the state $S$ entering 2040, the final decoded orders $P$ and the ordinary end state $T$. For each integer mask $m$ from 0 to 255 we computed

```js
const shocked = step(S, P, {...mix(m), built:T.built});
const service = sum(shocked.last);
const score = result(shocked);
```

Here `step` and `result` come from `engine.js`, and `mix` and `sum` from `trials.js`. This reproduces the build quantities of the ordinary final turn. The engine can still change dispatch, expenditure, service coverage and emissions. Each run starts from the same pre-shock state for that plan. Although the switches describe adverse years, the engine replaces the **entire 2040–49 turn** when it computes the final state. The study does not simulate 256 consecutive years.

A switch is active if its bit is set in $m$. The settings below come from `EVENTS` in `trials.js` and the corresponding operations in `engine.js`.

| Bit value | ID | Change relative to that world's settings |
| ---: | --- | --- |
| 1 | calm | Multiply wind availability by 0.84. |
| 2 | dark | Cap combined wind and solar energy over the coldest 55 days at 47% of the energy implied by their annual mean over those days. |
| 4 | cold | Apply the cold-weather profile and multiply heat needs by 1.105. |
| 8 | dry | Multiply available straw by 0.72. |
| 16 | react | Multiply nuclear output by 0.70. |
| 32 | cut | Disable electricity exchange with other countries. |
| 64 | fuel | Multiply coal, gas and oil prices by 3.78, 4.89 and 1.17, respectively. |
| 128 | over | Multiply build costs by 2.2 for nuclear, 1.16 for coal, oil, gas, wood and hydrogen stations, 1.13 for wind, 1.08 for cables, 1.01 for solar and 1.75 for hydro turbines. |

## Service coverage and goal attainment

The game's service test takes the minimum coverage fraction across all 13 towns and six services in the shocked turn. The services are home heating, lighting and appliances, work on farms and in factories, factory steam, travel, and fuel for ships, planes and machines (`NEED` in `names.js`). For coverage $c_{ak}$ of service $k$ in town $a$, the official binary outcome is

$$
H(m) = \mathbf{1}\!\left[\min_{a,k} c_{ak}(m) > 0.995\right].
$$

Exactly 99.5% therefore fails. Each town and service can determine the outcome regardless of the volume supplied. A national average can conceal a local shortfall.

We separately applied the game's four end-of-game tests to each shocked state. The goal count is the sum of these indicators, evaluated before rounding.

| CSV field | Condition |
| --- | --- |
| `goal_towns` | All 13 final development clocks are at least 2020. |
| `goal_living` | The ratio of cumulative income after energy spending to cumulative reference income is at least 0.99. The CSV stores the ratio, so 0.99 means 99%. |
| `goal_net` | The final annual national balance is ≤ 0 Mt CO₂e/year. |
| `goal_warming` | Accumulated simulated warming is < 1.5 °C under the game's global extrapolation of per-person emissions. |

Living standard and warming retain the earlier 19 turns. Warming describes a world following this path and cannot be attributed to Denmark alone. The goal tests are additional analyses of the same states. They do not enter $H$.

| Count out of 3,584 evaluations per column | Early | Late |
| --- | ---: | ---: |
| Service pass | 3,016 | 1,952 |
| Towns | 3,584 | 3,584 |
| Living standard | 514 | 1,897 |
| Final net balance | 2,864 | 3,180 |
| Warming | 3,584 | 0 |
| All four goals | 426 | 0 |
| Service pass and all four goals | 402 | 0 |

All 28 plans passed the service test with no shocks. The early plan passed more combinations in 12 worlds. In *Alone* the counts were 128 early and 256 late, and in *The speed limit* they were 128 and 200. In *As it was*, the early plan passed all 256 service tests but reached the living-standard threshold in only eight cases. Conversely, 24 early evaluations in *Cheap fuel* met all four goals while missing the service threshold.

## Matched switch comparisons

For each bit value $b$, take only masks for which the bit is off. Compare $H(m)$ with $H(m+b)$ in the same world and plan. There are 128 pairs per world and 1,792 per plan group for each switch. A loss is a pass becoming a failure. A gain is the reverse. With sums over the matched pairs,

$$
L_b=\sum H(m)[1-H(m+b)], \qquad G_b=\sum [1-H(m)]H(m+b).
$$

| Switch | Early losses | Early gains | Late losses | Late gains |
| --- | ---: | ---: | ---: | ---: |
| calm | 88 | 16 | 64 | 0 |
| dark | 88 | 16 | 64 | 0 |
| cold | 104 | 0 | 64 | 0 |
| dry | 32 | 0 | 8 | 0 |
| react | 504 | 0 | 56 | 0 |
| cut | 56 | 0 | 1,536 | 0 |
| fuel | 0 | 0 | 0 | 0 |
| over | 0 | 0 | 0 | 0 |

Each evaluation enters eight comparisons, one per switch. Adding these losses across rows would count some evaluations repeatedly. A zero in this table concerns service alone. Repeating the same calculation with `goal_living` in place of $H$, construction cost overruns produced 418 early losses and 317 late losses, with no gains.

## Reproduction and checks

Place [replay.mjs](replay.mjs) in `game-results/` in a checkout containing the cited public game files. From the repository root, run with Node.js 22 or newer and no additional packages.

```sh
node game-results/replay.mjs > rebuilt/masks.csv
node game-results/replay.mjs --summary > rebuilt/summary.json
```

The CSV key is `(world, plan, mask)`. Each combination occurs once. The JSON gives bit definitions, counts for 28 plans, and group totals with matched switches. For each switch, passes with the switch on minus passes with it off equal gains minus losses. The two pass counts sum to the group total.

We compared every mask's pass flag, minimum coverage and annual net emissions with a separate run of `trials.years()`, matched by key. All 7,168 agreed. For the unperturbed mask, all four goal flags agreed with the original replay for every plan. These checks test reproducibility of the game calculations. They do not validate the shocks against future weather, prices or infrastructure failures.
