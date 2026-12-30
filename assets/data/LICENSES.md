# Data shown on this website: sources, licences and changes

The values are the sources' own. Nothing is fitted or added.

## Published results of CO2 plasmas

- Files: `assets/data/co2-plasma.csv`, `assets/data/co2-plasma.json`, constant `PIO` in `src/bench/measured.js` (and in the built `assets/js/bench.js`), and the points of three kinds of plasma without a catalyst in `src/desk/published.js` (and in the built `assets/js/game/desk.js`)
- Shown in: the first chart of `literature.html`; the microwave and gliding arc calculators of the home page and of `tool-microwave-plasma-co2.html` and `tool-gliding-arc-co2.html`; the plasma experiment of `game-desk.html` and of the desk in the game; the preview pictures of the two tool pages, `assets/img/og/tool-microwave-plasma-co2.jpg` and `assets/img/og/tool-gliding-arc-co2.jpg`, which name the source
- Source: A. Salden et al., "Meta-analysis of CO2 conversion, energy efficiency, and other performance data of plasma-catalysis reactors with the open access PIONEER database", *Journal of Energy Chemistry* 86 (2023) 318-342, https://doi.org/10.1016/j.jechem.2023.07.022, figure 7b. Database: https://db.co2pioneer.eu
- Licence: CC BY 4.0, https://creativecommons.org/licenses/by/4.0/
- Changes: the positions of the points were read from the vector figure and written as conversion and energy efficiency with three significant digits; 1,329 of the 1,431 points lie inside the axes of the figure and are kept; grouped by plasma type and by use of a catalyst.
- The key `thermal` of the JSON file is not from the paper. It is the equilibrium of pure CO2 at 1 bar as the microwave calculator of this website computes it (`src/bench/models.js`).

## CO2 to methanol, published catalyst results

- Files: `assets/data/co2-methanol.csv`, `assets/data/co2-methanol.json`
- Shown in: the second chart of `literature.html`
- Source: Á. I. Toldy et al., "TheMeCat: Dataset of Thermocatalytic Conversion of CO2 to Methanol", *Scientific Data* 13 (2026) 165, https://doi.org/10.1038/s41597-025-06482-8. Data: version 1, https://doi.org/10.5281/zenodo.17085762
- Licence of the data: CC BY 4.0, https://creativecommons.org/licenses/by/4.0/
- Changes: temperature in °C in the JSON file; grouped by active component; names of the papers from their Crossref records; five rows of one paper carry DOIs that count up from row to row and were given the DOI of the paper. Of the 821 rows, 50 are left out: 47 lie above the thermodynamic limit at their own temperature, pressure and gas mixture (by more than 2% of the limit), one has a yield that is not its conversion times its selectivity, two lack a value.
- The limit is not from the dataset. It is the equilibrium of CO2 + 3 H2 = CH3OH + H2O alone, for ideal gases, computed with the NASA polynomials of Cantera (`nasa_gas.yaml`, https://cantera.org). That file names its original source: B. J. McBride, S. Gordon and M. A. Reno, "Coefficients for Calculating Thermodynamic and Transport Properties of Individual Species", NASA TM-4513, October 1993, https://ntrs.nasa.gov/citations/19940013151. The JSON file holds these polynomials under `thermo` (seven coefficients for each of the four gases, 200 to 1000 K, standard pressure 1 atm), so that the page can give the limit for a result that a visitor adds.

## Wind power, solar power and consumption in western Denmark, 2025

- Files: `assets/data/west-denmark-2025.csv`, `assets/data/west-denmark-2025.json`, constant `DK1` in `src/bench/measured.js` (and in the built `assets/js/bench.js`)
- Shown in: the third chart of `literature.html`, the wind calculator of the home page and of `tool-wind-solar-fuel.html`
- Source: Energinet, dataset "Production and Consumption - Settlement", price area DK1, read on 22 December 2026, https://www.energidataservice.dk/tso-electricity/productionconsumptionsettlement
- Licence: contains data used under the "Conditions for use of Danish public-sector data" from the Energi Data Service portal (www.energidataservice.dk), https://www.energidataservice.dk/Conditions_for_use_of_Danish_public_sector_data-License_for_use_of_data_in_ED.pdf
- Changes: the offshore and onshore classes of wind power are added up, and the classes of solar power with the estimate of self-consumption; whole MWh in the JSON file. `DK1` holds wind and solar power minus gross consumption, sorted by size; points that a straight line between their neighbours gives to within 0.006 GW are left out.

## CO2 microwave plasma, efficiency against pressure

- File: constant `MWP` in `src/bench/measured.js` (and in the built `assets/js/bench.js`)
- Shown in: the microwave calculator of the home page and of `tool-microwave-plasma-co2.html`
- Source: A. J. Wolf et al., *The Journal of Physical Chemistry C* 124 (2020) 16806-16819, https://doi.org/10.1021/acs.jpcc.0c03637. Data: https://doi.org/10.5281/zenodo.3909487
- Licence of the data: CC BY 4.0, https://creativecommons.org/licenses/by/4.0/
- Changes: the measurements at 950 W, by flow, with three significant digits.

## PEM electrolysis at 30 bar, cell voltage and hydrogen in the oxygen

- File: constant `PEMX` in `src/bench/measured.js` (and in the built `assets/js/bench.js`)
- Shown in: the electrolyzer calculator of the home page and of `tool-pem-electrolyzer.html`; the preview picture of that page, `assets/img/og/tool-pem-electrolyzer.jpg`, which names the source
- Source: S. Brundiers et al., *EES Catalysis* 4 (2026) 1190-1209, https://doi.org/10.1039/d6ey00106h. Data: https://doi.org/10.5281/zenodo.19361280
- Licence of the data: CC BY 4.0, https://creativecommons.org/licenses/by/4.0/
- Changes: two polarization curves of the cell without a recombination catalyst; hydrogen in the oxygen from the first measuring phase of each of the four cells, as the mean of the last five readings of each step; current density in A/cm².

## Ammonia from dielectric barrier discharges

- File: constant `NH3` in `src/bench/measured.js` (and in the built `assets/js/bench.js`)
- Shown in: the plasma ammonia calculator of the home page and of `tool-dbd-plasma-ammonia.html`; the twelve rows of the review also in the preview picture of that page, `assets/img/og/tool-dbd-plasma-ammonia.jpg`, which names the source
- Sources: J. Sun et al., *ACS Sustainable Chemistry & Engineering* 13 (2025) 15576-15587, https://doi.org/10.1021/acssuschemeng.5c06251, data https://doi.org/10.5281/zenodo.17787190; Y. Feng et al., *Chemical Engineering Journal* 510 (2025) 161553, https://doi.org/10.1016/j.cej.2025.161553, data https://doi.org/10.5281/zenodo.17804163; K. Vodlan et al., *ACS Catalysis* (2026), https://doi.org/10.1021/acscatal.6c00096, data https://doi.org/10.5281/zenodo.21127479; H. Hosseini, *RSC Advances* 13 (2023) 28211-28223, https://doi.org/10.1039/d3ra05580a, table 1
- Licence: CC BY 4.0 for the three datasets, https://creativecommons.org/licenses/by/4.0/; CC BY 3.0 for the review, https://creativecommons.org/licenses/by/3.0/
- Changes: energy in kWh per kg of ammonia, from the measured concentration, the flow and the plasma power with 24.5 L/mol, the formula of the papers, or as the inverse of the energy yield; twelve rows of table 1 of the review, those that name a yield and whose energy yield and energy cost agree.

## Polarization curves of PEM fuel cells

- File: constant `FC` in `src/bench/measured.js` (and in the built `assets/js/bench.js`)
- Shown in: the fuel cell calculator of the home page and of `tool-pem-fuel-cell.html`; the preview picture of that page, `assets/img/og/tool-pem-fuel-cell.jpg`, which names the source
- Source: S. Hamidi, S. Haghighi and K. Askari, "Dataset of Standard Tests of Nafion 112 Membrane and Membrane Electrode Assembly (MEA) Activation Tests of Proton Exchange Membrane (PEM) Fuel Cell", `pem-dataset1` version 1.1, https://github.com/ECSIM/pem-dataset1, https://doi.org/10.26434/chemrxiv.11902023
- Licence: CC BY 4.0, https://creativecommons.org/licenses/by/4.0/
- Changes: current density in A/cm² instead of mA/cm²; one of the 78 conditions repeats the numbers of another one and is left out.

## PEM electrolyzer stack, simulated with Aspen Plus

- Files: `assets/data/pem-stack.csv`, `assets/data/pem-stack.json`
- Shown in: `project-pem-electrolyzer-dataset-neural-networks.html`
- Source: the site's owner, M. Jahanbakhsh, https://github.com/mrezajbh/electrolyzermlp (its README gives the code there under CC0 1.0)
- Changes: none in the CSV file. The JSON file holds eight of the 16 results, scaled to 16 bits, the marks of the 1,000 test points, the errors of the three networks, and the weights of the network with 64-64 neurons, trained again on 22 December 2026 (TensorFlow 2.16.1, Keras 3.3.3, random seed 42).

## Power curves of reference wind turbines

- File: constant `TURB` in `src/bench/measured.js` (and in the built `assets/js/bench.js`)
- Shown in: the wind calculator of the home page and of `tool-wind-solar-fuel.html`; the curve of the IEA 15 MW turbine also in the preview picture of that page, `assets/img/og/tool-wind-solar-fuel.jpg`
- Source: wind turbine power curve archive, package `turbine-models` version 0.2.2, https://doi.org/10.11578/dc.20210112.1 (IEA 3.4 MW, DTU 10 MW and IEA 15 MW reference turbines)
- Changes: power in MW instead of kW; points that a straight line between their neighbours gives to within 0.05% of the rated power are left out.
- Licence:

```
BSD 3-Clause License

Copyright (c) 2020, Alliance for Sustainable Energy, LLC
All rights reserved.

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions are met:

1. Redistributions of source code must retain the above copyright notice, this
   list of conditions and the following disclaimer.

2. Redistributions in binary form must reproduce the above copyright notice,
   this list of conditions and the following disclaimer in the documentation
   and/or other materials provided with the distribution.

3. Neither the name of the copyright holder nor the names of its
   contributors may be used to endorse or promote products derived from
   this software without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE
FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR
SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER
CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY,
OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
```

## Costs of wind and solar power, electrolysis, ammonia and methanol plants, 2020 to 2050

- File: `assets/data/levelized-cost.json`, written by `tests/reference/technology_data.py`
- Shown in: `tool-levelized-cost.html`; costs that the page computes from these values also in two preview pictures, `assets/img/og/tool-levelized-cost.jpg` and `assets/img/og/tools.jpg`
- Source: PyPSA technology-data, version 0.16.0, https://doi.org/10.5281/zenodo.24315236: its cost tables `outputs/costs_2020.csv` to `outputs/costs_2050.csv`, and five of its input files: `inputs/technology_data_for_el_and_dh.xlsx` (data sheets "20 Onshore turbines", "21 Offshore turbines", "22 Utility-scale PV" and "22 Utility-scale PV tracker" of the Danish Energy Agency), `inputs/data_sheets_for_renewable_fuels.xlsx` (data sheets "86 AEC 100 MW", "98 Methanol from hydrogen" and "103 Hydrogen to Ammonia" of the Danish Energy Agency), `inputs/technology_data_for_carbon_capture_transport_storage.xlsx` (data sheet "403.a Direct air capture" of the Danish Energy Agency), `inputs/technology_data_for_industrial_process_heat.xlsx` (data sheet "310.1 Electric boiler steam" of the Danish Energy Agency) and `inputs/prc_hicp_aind__custom_20097956_spreadsheet.xlsx` (Eurostat, harmonised index of consumer prices, annual average rate of change, all items, European Economic Area)
- Licence: the readme of the release gives the code in its folder `scripts` under the GNU General Public License, version 3, and says that other licences and terms of use may apply to the input data. This website holds single values of these tables, each with the source that the data name for it, and none of the code.
- Changes: only the rows that the page uses are kept. The full-load hours are read from the data sheets; for a year that a data sheet does not give, the value is the straight line between the two years next to it, which is how the cost table fills its own rows. Wind turbines at sea are not the row of the cost table: investment, operation, lifetime and full-load hours are those of data sheet 21, and its money of 2020 is brought to money of 2025 with the Eurostat rates, as the cost table does for its rows. The amounts of hydrogen, electricity and nitrogen of the ammonia plant are those of data sheet 103 and not the rows of the cost table. In the same way, the hydrogen, the CO2, the electricity and the steam of the methanol plant are those of data sheet 98, and the heat and the electricity of the capture unit are those of data sheet 403.a; for a year that these data sheets do not give, the value is the straight line between the two years next to it. The page says why in its section "Where the sliders start".

## Wind and solar power of each day in the ammonia plant explorer

- Files: the keys `wind` and `solar` of the 24 files in `assets/data/ammonia-plant/`
- Shown in: the chart "The year, day by day" of `tool-ammonia-plant.html`; the preview picture of that page, `assets/img/og/tool-ammonia-plant.jpg`, which names the source
- Source of the weather: hourly capacity factors of wind and solar power in Denmark for 2018 from Renewables.ninja, version 1.3, https://www.renewables.ninja. S. Pfenninger and I. Staffell, *Energy* 114 (2016) 1251-1265, https://doi.org/10.1016/j.energy.2016.08.060; I. Staffell and S. Pfenninger, *Energy* 114 (2016) 1224-1239, https://doi.org/10.1016/j.energy.2016.08.068
- Licence of the weather files: CC BY-NC 4.0, https://creativecommons.org/licenses/by-nc/4.0/
- Changes: the weather files are not in this repository. These values are not the source's own: they are results of my sizing model, the electricity of the wind turbines and of the solar PV of each sized plant (its size times the capacity factor of each hour), summed over each day, in MWh.

## Wind and solar power of each day in the e-methanol plant explorer

- Files: the keys `wind` and `sun` of the 56 files in `assets/data/e-methanol-plant/`
- Shown in: the chart "The year, day by day" of `tool-e-methanol-plant.html`; the preview picture of that page, `assets/img/og/tool-e-methanol-plant.jpg`, which names the source
- Source of the weather: hourly capacity factors of wind and solar power in Denmark for 2018 from Renewables.ninja, version 1.3, https://www.renewables.ninja. S. Pfenninger and I. Staffell, *Energy* 114 (2016) 1251-1265, https://doi.org/10.1016/j.energy.2016.08.060; I. Staffell and S. Pfenninger, *Energy* 114 (2016) 1224-1239, https://doi.org/10.1016/j.energy.2016.08.068
- Licence of the weather files: CC BY-NC 4.0, https://creativecommons.org/licenses/by-nc/4.0/
- Changes: the weather files are not in this repository. These values are not the source's own: they are results of my sizing program for the e-methanol plant, the electricity of the wind turbines and of the solar PV of each sized plant (its size times the capacity factor of each hour), summed over each day, in MWh.

## Numbers of the strategy game

- Files: `assets/js/game/data.js`, the numbers of the plasma plants in `assets/js/game/plasma.js`, with the rules in `assets/js/game/engine.js`, the plan of the real Denmark in `assets/js/game/policy.js`, the numbers of the other worlds in `assets/js/game/worlds.js`, those of the bad years in `assets/js/game/trials.js`, and the people and emissions of groups of countries in `assets/js/game/follow-data.js`
- Shown in: `game.html`, `game-lessons.html`, `game-book.html`
- Source: every number has its source on `game.html#sources`; the numbers that only the technology book uses have theirs at the end of each entry of `game-book.html`. The power series of 2025 (field `series`) is Energinet, dataset "Production and Consumption - Settlement", https://www.energidataservice.dk/tso-electricity/productionconsumptionsettlement. The prices at the neighbours (`series.north`, `series.south`) are Energinet, datasets "Elspot Prices" and "Day-Ahead Prices", https://www.energidataservice.dk/tso-electricity/DayAheadPrices. Methane, nitrous oxide and land use before 1990: M. W. Jones and others, https://zenodo.org/records/14054503, CC BY 4.0. Groups of countries (`follow-data.js`): the same emissions of all countries, added up, and the warming they cause, computed with the equation of the game; people in the middle year of each decade from HYDE, Gapminder and the United Nations through Our World in Data, https://ourworldindata.org/grapher/population, and from the middle projection of the United Nations, https://ourworldindata.org/grapher/population-with-un-projections
- Licence: the series of power and prices contain data used under the "Conditions for use of Danish public-sector data" from the Energi Data Service portal, https://www.energidataservice.dk/Conditions_for_use_of_Danish_public_sector_data-License_for_use_of_data_in_ED.pdf. Of all other sources this repository holds only single values and means over ten years, no data file. The licences of the sources stay in force: data shown through Our World in Data belong to their makers, and the Global Macro Database (https://github.com/KMueller-Lab/Global-Macro-Database) is for research and may not be hosted again.
- Changes: means over ten years, with straight lines between the years that have data. The series are averaged over three hours and kept in one byte a step, the power divided by its largest value, the prices as a mean of the zones by the capacity of today's cables. The gases before 1990 are brought to the level of the official inventory of 1990.

## Two games with and without plasma plants

- File: `assets/data/game-plasma.json`
- Shown in: `game.html#plasma`
- Source: made for this website by a search program that plays the strategy game; the numbers of the plants come from the papers named in `assets/js/game/plasma.js` and on `game.html#sources` (single values, no data file of others)
- Licence: free to use with a link to this website

## Numbers behind the works of One Denmark, level 2

- Files: `assets/data/one-denmark-molecules.csv`, and the same numbers in `NUM` of `assets/js/game/one/mol.js`
- Shown in: `game-one.html` (level 2) and `game.html#molecules`
- Source: each row names its source, the place in the source and the address. The nitrogen used in Denmark from 1961 on is "Nitrogen fertilizer use – UN FAO", Food and Agriculture Organization of the United Nations, with major processing by Our World in Data, https://ourworldindata.org/grapher/fertilizer-use-nutrient
- Licence: the file holds single values and short series of one value a year. The licences of the sources stay in force
- Changes: units changed and prices brought to one year, as the column "how" says for each row marked "counted"

## Maps of the seven reactors of One Denmark, level 2

- File: `assets/js/game/one/react-data.js`, written by `tools/game/one-reactions.mjs` with the models in `assets/js/game/one/reactors.js`
- Shown in: `game-one.html` (level 2) and `game.html#molecules`
- Source: results of my own calculations with published equations; each constant names its source in `reactors.js`, and the papers stand in the table on `game.html#molecules`
- Two flames: coefficients for the heat of the gases by B. J. McBride, S. Gordon and M. A. Reno, NASA TM-4513, October 1993, https://ntrs.nasa.gov/citations/19940013151, and reactions of GRI-Mech 3.0, both as they come with Cantera 3.2.0 (https://pypi.org/project/cantera/), BSD 3-clause licence
- Licence: the maps are free to use with a link to this website

## Hours of 2025 in the control room of the strategy game

- File: `assets/data/game-hours.json`, read by `assets/js/game/week.js`
- Shown in: `game.html`
- Power, wind, sun and use: Energinet, Energi Data Service, datasets "Production and Consumption - Settlement", https://www.energidataservice.dk/tso-electricity/productionconsumptionsettlement, and "Capacity per Municipality". Prices of the neighbours: "Elspot Prices" and "Day-Ahead Prices", https://www.energidataservice.dk/tso-electricity/DayAheadPrices. Forecast of the day before: "Forecast Wind and Solar Power, Hour Resolution", https://www.energidataservice.dk/tso-electricity/Forecasts_Hour
- Temperature at 2 m: NASA POWER (MERRA-2), https://registry.opendata.aws/nasa-power/
- Licence of the data of Energinet: "Conditions for use of Danish public-sector data", https://www.energidataservice.dk/Conditions_for_use_of_Danish_public_sector_data-License_for_use_of_data_in_ED.pdf
- Changes: wind and sun as parts of the capacity of the month, use and need of heat as parts of the mean of the year, prices as a mean of the zones by the capacity of today's cables, temperature as a mean of 13 places by their people. Every series has 256 levels. Hours without a forecast show what really came. The page brings each forecast to the same energy in the year as what really came.

## Numbers in the laboratory of the strategy game

- Files: `assets/js/game/lab/e-farm.js`, `e-torch.js`, `e-sun.js`, `e-pile.js`, `e-arc.js`, `e-silent.js`, `e-star.js`
- Shown in: `game.html` (wind farm, plasma torch, solar cell, first reactor, electric arc, silent discharge, ring of ITER)
- Wind farm: power and thrust of the Vestas V80 and the winds of a year at Horns Rev in twelve sectors, from PyWake 2.6.20 (DTU Wind and Energy Systems, https://pypi.org/project/py-wake/), MIT licence
- Plasma torch and electric arc: coefficients for the heat of the gases by B. J. McBride, S. Gordon and M. A. Reno, NASA TM-4513, October 1993, https://ntrs.nasa.gov/citations/19940013151, and reactions of GRI-Mech 3.0 (four for carbon dioxide, three for air), both as they come with Cantera 3.2.0 (https://pypi.org/project/cantera/), BSD 3-clause licence
- Solar cell: reference spectrum ASTM G173-03 (global tilt), as it comes with pvlib 0.16.2 (https://pypi.org/project/pvlib/), BSD 3-clause licence
- Reactor: shares and decay of the late neutrons from the reactor course of TU Dresden, warmth and bubbles from Remley and others, Geneva paper P/1079 (1958); links stand beside the experiment
- Electric arc: power, air, temperatures and yields as K. Birkeland printed them, *Transactions of the Faraday Society* 2 (1906) 98, https://doi.org/10.1039/tf9060200098
- Silent discharge: fields and yields of ozone from Y. Zhou and others, *IEEE Transactions on Plasma Science* 44 (2016) 2129, https://doi.org/10.1109/tps.2016.2579167, and G. Huang and others, *IEEE Transactions on Plasma Science* 44 (2016) 2111, https://doi.org/10.1109/tps.2016.2570758. The table of the electrons is the result of an own calculation (Boltzmann equation in two terms) with the cross sections for oxygen of A. V. Phelps, private communication, from the Phelps collection of LXCat (http://www.lxcat.net/contributors/#d19), as they come with Cantera 3.2.0; the cross sections themselves are not in the file
- Ring of ITER: sizes and values of the design point from the ITER Plant Description Document, chapter 4, https://www.fusion.qst.go.jp/ITER/FDR/PDD/PDD_4_Physics.pdf; the speed of the burning from H.-S. Bosch and G. M. Hale, *Nuclear Fusion* 32 (1992) 611, https://doi.org/10.1088/0029-5515/32/4/I07
- Changes: the spectrum is summed over steps of 10 nm (100 nm in the far infrared), and the reactions are written with their reverse rates from the balance

## Electrons in nitrogen and oxygen on the page of the theory

- Files: `assets/data/electrons.json`, and the keys `electron` and `measured` of `assets/data/theory.json`
- Shown in: `game-theory.html#electron`
- Cross sections: A. V. Phelps, private communication, from the Phelps collection of LXCat, https://www.lxcat.net (http://www.lxcat.net/contributors/#d19), as they come with Cantera 3.2.0 (https://pypi.org/project/cantera/), BSD 3-clause licence. The collection asks to be named wherever its data are used
- Measured speeds in nitrogen (key `measured`): single values from table I of M. J. E. Casey and others, https://arxiv.org/abs/1904.06671
- Changes: the cross sections are written as pairs of energy and area for each kind of hit. The key `electron` is the result of an own calculation (Boltzmann equation in two terms)

## Limits of nature and the climate experiment on the page of the theory

- Files: the keys `race` and `six` of `assets/data/theory.json`
- Shown in: `game-theory.html#nature` and `game-theory.html#dilemma`
- Limits of the machines: worked out in `assets/js/theory/limits.js` and `gibbs.js` from the numbers of the game; their sources stand on `game-theory.html#sources`
- Climate experiment: M. Milinski and others, *PNAS* 105 (2008) 2291-2294, https://doi.org/10.1073/pnas.0709546105 (single values of the paper). The key `six` holds games of computer players of this website, not data of the experiment
- Licence: the results made for this website are free to use with a link to it

## Climate model of the strategy game

- File: `assets/data/game-climate.json`, read by `assets/js/game/climate.js`
- Shown in: `game.html`
- 500 sets of numbers for the climate model FaIR: C. Smith and others, https://doi.org/10.5194/gmd-17-8569-2024, data 1.6.1, https://doi.org/10.5281/zenodo.23208444, CC BY 4.0
- Seven futures of the emissions: D. P. van Vuuren and others, https://doi.org/10.5194/gmd-19-2627-2026, data, https://doi.org/10.5281/zenodo.20713982, MIT licence
- Measured warming, CO₂ in the air and effects of the other gases, soot and clouds: P. M. Forster and others, https://doi.org/10.5194/essd-18-3889-2026, data, https://doi.org/10.5281/zenodo.20499280, CC BY 4.0
- Changes: rounded; the futures are shown as the warming that the model gives for them; what is not a gas of the game is one series a set.

## Sea and storm floods of the strategy game

- Files: `assets/data/game-sea.json`, `assets/js/game/storms.js`, `assets/img/game/world/rise.*`, `assets/img/game/globe.*`
- Shown in: `game.html`
- Heights of the land: EU-DEM, as for the map (produced using Copernicus data and information funded by the European Union)
- Positions of the places: GeoNames, https://www.geonames.org, CC BY 4.0
- Heights of the water in the storm floods: single measured values, each with its source on the page
- Globe: Blue Marble Next Generation, NASA Earth Observatory, https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/
- Changes: for every cell of the map the lowest height of the sea at which water reaches it from the coast, without dikes; land under water counted by area. The clouds of the globe are drawn by a program.

## Map of the strategy game

- Files: `assets/img/game/map*`, `assets/img/game/home-*`, `assets/js/game/map.js`, `assets/img/og/game.jpg`, `assets/img/xs/page-game.*`, and in `assets/js/game/data.js` the area, the farm land, the forest, the streams and the wind of the 13 areas
- Shown in: `game.html`, `index.html`
- Land cover: © ESA WorldCover project 2021, contains modified Copernicus Sentinel data (2021) processed by the ESA WorldCover consortium, https://zenodo.org/records/7254221, CC BY 4.0
- Heights and sea floor: terrain tiles of the AWS Open Data programme, https://registry.opendata.aws/terrain-tiles/. For this map: SRTM and GMTED2010 (U.S. Geological Survey), EU-DEM layers (produced using Copernicus data and information funded by the European Union) and ETOPO1 (NOAA)
- Municipalities: DAGI, Danish Agency for Climate Data, copy at https://github.com/Neogeografen/dagi. Neighbour countries: Natural Earth, public domain
- People of each area: Kontur Population, https://data.humdata.org/dataset/kontur-population-dataset, CC BY 4.0
- Wind of each area: NASA POWER (MERRA-2), https://registry.opendata.aws/nasa-power/
- Changes: municipalities joined to 13 areas and their borders made simpler; land cover, heights and sea floor drawn as a picture with light and shade; towns, plants and cables are illustrations. The 3D map (`assets/models/denmark-2.bin`, `assets/img/game/world`) is made from the same data; its streets, railways, farms and ship routes are drawn by a program. The water power of an area is computed from the heights alone.

## Records of papers

- File: `assets/js/library.js`
- Titles, authors, journals and citation counts: Crossref (https://www.crossref.org), read on 22 December 2026. Free copies: OpenAlex (https://openalex.org, CC0), read on the same day; each copy in a repository was opened and compared with the title of the paper. Spelling of titles and names was corrected where the record was damaged.
