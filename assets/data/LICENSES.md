# Data shown on this website: sources, licences and changes

The values are the sources' own. Nothing is fitted or added.

## Published results of CO2 plasmas

- Files: `assets/data/co2-plasma.csv`, `assets/data/co2-plasma.json`, constant `PIO` in `src/bench/measured.js` (and in the built `assets/js/bench.js`)
- Shown in: the chart of `literature.html`, the microwave and gliding arc calculators of the home page
- Source: A. Salden et al., "Meta-analysis of CO2 conversion, energy efficiency, and other performance data of plasma-catalysis reactors with the open access PIONEER database", *Journal of Energy Chemistry* 86 (2023) 318-342, https://doi.org/10.1016/j.jechem.2023.07.022, figure 7b. Database: https://db.co2pioneer.eu
- Licence: CC BY 4.0, https://creativecommons.org/licenses/by/4.0/
- Changes: the positions of the points were read from the vector figure and written as conversion and energy efficiency with three significant digits; 1,329 of the 1,431 points lie inside the axes of the figure and are kept; grouped by plasma type and by use of a catalyst.
- The key `thermal` of the JSON file is not from the paper. It is the equilibrium of pure CO2 at 1 bar as the microwave calculator of this website computes it (`src/bench/models.js`).

## Polarization curves of PEM fuel cells

- File: constant `FC` in `src/bench/measured.js` (and in the built `assets/js/bench.js`)
- Shown in: the fuel cell calculator of the home page
- Source: S. Hamidi, S. Haghighi and K. Askari, "Dataset of Standard Tests of Nafion 112 Membrane and Membrane Electrode Assembly (MEA) Activation Tests of Proton Exchange Membrane (PEM) Fuel Cell", `pem-dataset1` version 1.1, https://github.com/ECSIM/pem-dataset1, https://doi.org/10.26434/chemrxiv.11902023
- Licence: CC BY 4.0, https://creativecommons.org/licenses/by/4.0/
- Changes: current density in A/cm² instead of mA/cm²; one of the 78 conditions repeats the numbers of another one and is left out.

## Power curves of reference wind turbines

- File: constant `TURB` in `src/bench/measured.js` (and in the built `assets/js/bench.js`)
- Shown in: the wind calculator of the home page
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

## Records of papers

- File: `assets/js/library.js`
- Titles, authors, journals and citation counts: Crossref (https://www.crossref.org), read on 22 December 2026. Spelling of titles and names was corrected where the record was damaged.
