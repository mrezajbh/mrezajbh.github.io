/* CAD designs shown in the CAD lab, on their own pages and on project pages.
   Every fact below is copied from the design package in MJ's project folder (README, design notes,
   geometry checks, design-basis PDFs) or from the cited paper. Envelope sizes come from the STEP geometry.
   Models: assets/models/<id>.glb, converted from the original STEP assemblies with their part names and colours.

   Viewer settings per model:
     glass:  regex of part names drawn as transparent glass or quartz
     ghost:  regex of reference bodies drawn as translucent volumes
     screen: regex of mesh or screen proxies drawn semi-transparent
     layers: [label, regex, shownAtStart]  toggles in the viewer
     notes:  [part-name regex, text]  pinned labels in the viewer
     cut:    axis (x, y or z) of the section the viewer opens with, for designs whose inside matters
     lift:   [regex, regex, ...]  parts with a face in the plane of a face of a larger part: drawn a hair in front of it, a later entry
             in front of an earlier one, so that the two do not flicker through each other
*/
const DOI = d => "https://doi.org/" + d;

export const FAMILIES = {
  dbd: ["Dielectric barrier discharge", "#b48cff"],
  gad: ["Gliding arc", "#ff8a4c"],
  mw:  ["Microwave plasma", "#ffcf5a"]
};

export const DESIGNS = [
{
  id: "dbd-module-rev2", nick: "18-cell DBD module", family: "dbd", year: "2026",
  title: "18-cell DBD discharge module, Rev 2",
  kind: "Reconstruction of a published reactor",
  short: "Upright 175-part reconstruction of the Francke, Rudolph and Miessner (2003) DBD reactor: 18 dielectric barriers, 17 internal electrodes and 36 gas gaps of 2 mm.",
  model: { glb: "assets/models/dbd-module-rev2.glb", lift: ["spacer"], cut: "y",
    notes: [["^Dielectric barrier 10$", "Dielectric barrier · 245 × 370 × 2 mm"], ["^Electrode 09 HV$", "Internal electrode · 182 × 280 × 1 mm"], ["^Ground endplate 02$", "Outer ground plate · 7.5 mm (assumed)"]] },
  parts: 175, envelope: [160, 381.25, 245],
  facts: [
    ["Assembled core", "140 × 370 × 245 mm (width × depth × height)"],
    ["Complete envelope", "≈ 160 × 381.25 × 245 mm, including rods and front hooks"],
    ["Dielectric plates", "245 × 370 × 2 mm (stated in paper)"],
    ["Internal electrodes", "182 × 280 × 1 mm (stated in paper)"],
    ["Inter-barrier slot", "5 mm (stated in paper)"],
    ["Gas gap at each electrode face", "2 mm (centred electrode in the 5 mm slot)"],
    ["Electrical cells / gas gaps", "18 / 36 (stated in paper)"],
    ["Nominal active volume", "3.66912 L = 18 × 2 × 182 × 280 × 2 mm³ (paper reports 3.67 L)"],
    ["Topology", "18 barriers, 17 alternating internal electrodes, 2 grounded outer plates (inferred)"],
    ["Outer ground plates", "7.5 mm each (assumed, to close the nominal 140 mm core)"],
    ["PTFE guides", "OD 5, ID 1.2, length 280 mm, slot 1.0 mm (assumed)"],
    ["Rods", "Eight nominal M6, 160 mm long (assumed; threads simplified)"]
  ],
  notes: [
    "Revision 2 stands the module upright: the 245 mm plate dimension is vertical, the 370 mm dimension runs front to back and the 140 mm stack runs across the front. Both collector buses sit on the front face, the HV bus at Z = 209.5 mm and the ground bus at Z = 35.5 mm.",
    "The modelled PTFE slots are 1.0 mm wide for the 1.0 mm electrodes, so the guides centre the electrodes by nominal contact.",
    "Re-import verification found 175 valid closed solids, no positive-volume component clashes, 36 two-millimetre gas gaps and 36 unobstructed centre flow lines. All 34 electrode/guide contacts and all 19 electrode/endplate-to-bus contacts were checked at nominal geometry.",
    "Barrier and spacer material is the paper's mica and high-temperature silicone-resin compound. Internal electrodes are stainless steel and guides are PTFE, as stated by the source. Other metal grades and the insulation materials are assumptions. Colours identify material and function."
  ],
  status: "Detailed geometric reconstruction for inspection and further design. It is not a manufacturing drawing and has no high-voltage qualification.",
  sources: [["Francke, Rudolph and Miessner (2003). Design and Operating Characteristics of a Simple and Reliable DBD Reactor for Use with Atmospheric Air. Plasma Chemistry and Plasma Processing 23, 47–57. Section 2 and Figures 1–2.", DOI("10.1023/A:1022412718224")]],
  details: [
    ["layers", "Stepped cut through the stack: barriers, electrodes, spacers and guides"],
    ["bus", "Front edge: the high-voltage electrodes hook onto the upper collector bus"],
    ["gaps", "Level cut through the stack: the 2 mm gas gaps between electrodes and barriers"]
  ],
  renders: [
    ["overview.webp", "Overview of the revised model with the stack section", 2400, 1500, "#e7ecef"],
    ["fullmodule.webp", "Complete discharge module", 2000, 1800, "#f8faf9"],
    ["section.webp", "Section through the stack: barriers, spacers and electrodes", 2000, 1800, "#f8faf9"],
    ["slot_detail.webp", "Mechanical slot: construction detail", 2000, 1800, "#f8faf9"],
    ["exploded.webp", "Mechanical slot exploded: two barriers, two spacers, one electrode, two PTFE guides", 2000, 1800, "#f8faf9"],
    ["electrical_cell.webp", "Single electrical cell: one barrier between opposite-potential electrodes", 2000, 1800, "#f8faf9"]
  ],
  project: "multilayer-dbd-module"
},
{
  id: "mrgap-five-node", nick: "MRGAP plasmatron", family: "gad", year: "2026",
  title: "MRGAP five-node gliding arc plasmatron",
  kind: "Reconstruction of a published reactor, with a proposed housing",
  short: "Five parallel gliding arc nodes with independent cathode terminals, a shared grounded anode plate and a water-cooled post-plasma chamber. 181 named solids.",
  model: { glb: "assets/models/mrgap-five-node.glb", lift: ["gasket|face seal|retaining collar"], cut: "z",
    layers: [["Pressure and post-plasma shells", "shell - proposed|Inlet head|Outlet head|Water jacket", true]],
    notes: [["^Node 01 - Cathode cup", "Cathode body Ø18 × 19 mm (published)"], ["^Grounded anode plate", "Common anode plate 160 OD × 8.5 mm"], ["^Water jacket", "Water jacket 140 ID / 146 OD"]] },
  parts: 181, envelope: [490.8, 190, 208],
  facts: [
    ["Nodes", "5 (published); centres at (0,0) and (±26, ±26) mm in Y/Z"],
    ["Cathode body", "Ø18 × 19 mm (published); cavity 14 ID × 15 deep, closed end 4"],
    ["Anode body", "Ø20 × 13 mm (published) with a Ø9 axial outlet"],
    ["Ceramic separation", "5 mm (published), with a Ø3.2 tangential inlet per node"],
    ["Common anode plate", "160 OD × 8.5 mm, plus PE tab"],
    ["Gas shells", "120 ID / 128 OD; pressure shell 127.9 mm, post-plasma shell 259.2 mm long"],
    ["Water jacket", "140 ID / 146 OD, 215 mm long; two 12 OD / 8 ID ports"],
    ["External gas ports", "Inlet 14 OD / 10 ID; outlet 18 OD / 14 ID"],
    ["Overall assembly", "490.8 × 190 × 208 mm, including feet and ports"],
    ["Source operating range", "30–80 L/min total CO2, individual GAD-1000 negative-DC supplies around 1 kW per node"]
  ],
  notes: [
    "Intended gas route: common inlet → pressure chamber → five tangential node inlets → cup circulation → axial node outlets → shared collector → gas outlet. Geometric continuity has been checked; flow distribution and plasma stability remain unvalidated.",
    "Each cathode has its own pin and insulating feedthrough envelope. The anodes share the grounded plate, and the external PE tab gives a separate bonding location.",
    "The STEP reopens as an assembly of valid closed solids and pairwise solid interference was checked. Separate geometric passages exist for the five node gas feeds, the common outlet and the cooling jacket."
  ],
  status: "Mechanical design study: published node dimensions with independently selected housing dimensions. Requires engineering review before fabrication.",
  sources: [["O’Modhrain, Trenchev, Gorbanev and Bogaerts (2024). Upscaling Plasma-Based CO2 Conversion: Case Study of a Multi-Reactor Gliding Arc Plasmatron. ACS Engineering Au 4, 333–344. Section 4 and Figure 1 give the node dimensions.", DOI("10.1021/acsengineeringau.3c00067")]],
  details: [
    ["node", "One reactor node cut along its axis: cathode cup, ceramic separator and anode body"],
    ["five", "The five nodes on their common plate, with shell, inlet head and flange bolts hidden"],
    ["jacket", "Outlet side cut open: the channel of the water jacket around the gas chamber"]
  ],
  renders: [["cutaway.webp", "Reconstructed assembly: longitudinal half-section, one reactor node and the five-node arrangement", 2000, 1400]]
},
{
  id: "planar-rev-b", nick: "Planar gliding arc, Rev B", family: "gad", year: "2026",
  title: "1 L/min planar gliding arc reactor, Rev B",
  kind: "Own design around a reconstructed electrode profile",
  short: "Compact research assembly with conventional diverging electrodes and redesigned containment, feed, afterglow cooling and field integration. 87 parts, 11.24 mL total process gas volume.",
  model: { glb: "assets/models/planar-rev-b.glb", lift: ["^E[12] |gasket|^J[12] .*conductor|rear washer|^Tie 06 nut"], glass: "^W0[12] ",
    layers: [["Fasteners", "^(Tie|Quench flange|Stand|Magnet carrier|J[12] (HV|RETURN) bridge) ", true]],
    notes: [["^E1 HV electrode", "80 mm diverging electrode · 3.5 mm minimum gap"], ["^Q01 ", "Quench core · three 2 mm bores, 30 mm long"], ["^W01 ", "Full-width quartz window"]] },
  parts: 87, envelope: [170, 100, 283],
  facts: [
    ["Parts", "87"],
    ["Overall", "170 × 100 × 283 mm"],
    ["Total process gas volume", "11.24 mL, incl. 8.72 mL cassette and 0.785 mL quench core (geometric void volumes)"],
    ["Electrodes", "80 mm profile, blades 80 × 35 mm × channel depth"],
    ["Minimum gap / channel depth", "3.5 mm / 3 mm (retained from the earlier model)"],
    ["Feed", "6 × 1 mm buried inlet transition to a 3 × 3 mm feed slot; buried outlet at least 8 × 1 mm"],
    ["Quench core", "Three parallel 2 mm bores, 30 mm long, 8 mm-ID manifolds, separate coolant jacket"],
    ["Magnetic option", "Removable carrier outside the rear window; magnet envelope 50 × 10 × 1.5 mm"],
    ["Cold-gas velocity at 1 L/min", "Feed slot 1.85 m/s · throat 1.59 m/s · quench bores 1.77 m/s (continuity estimates)"]
  ],
  notes: [
    "The 80 mm electrode profile, 3.5 mm minimum gap and 3 mm channel are retained from the earlier model, whose profile was reconstructed from Ivanov et al. (2023). New containment, collector, quench and mounting dimensions are proposed engineering choices.",
    "Full-width quartz faces and a closed ceramic frame cover the complete 80 mm blade height. The downstream route replaces a 150 mm-ID × 122 mm collector (about 2.16 L) with an 11.24 mL process path.",
    "Geometric verification: 87 valid closed solids, no positive-volume interference and a successful STEP round-trip. Independent closed-void tests found distinct gas, coolant and exterior domains, no modelled bypass of the slot or throat, and all three quench bores connected."
  ],
  status: "Mechanical research assembly. Conversion and efficiency gains remain unmeasured; geometry checks alone cannot validate discharge or conversion performance.",
  calc: "planar",
  sources: [
    ["Ivanov et al. (2023). Journal of CO2 Utilization 67, 102300. Source of the electrode profile.", DOI("10.1016/j.jcou.2022.102300")],
    ["Lazarova et al. (2024). Plasma 7, 877–890. Channel depth: of 1–4 mm, 3 mm gave the best overall balance.", DOI("10.3390/plasma7040048")],
    ["Vertongen, Tsonev and Bogaerts (2025). Chemical Engineering Journal 505, 159487. Afterglow cooling.", DOI("10.1016/j.cej.2025.159487")],
    ["Liu et al. (2026). Plasma Processes and Polymers 23, e70203. Magnetic field direction.", DOI("10.1002/ppap.70203")]
  ],
  details: [
    ["channel", "The two electrodes and the gap between them, behind the front quartz window"],
    ["outlet", "Outlet cut open: quench core, water jacket and sample port"],
    ["rear", "Rear side with the removable carrier of the magnet option"]
  ],
  renders: [["cutaway-flow.webp", "Gas path section, assembly view and three-bore quench core", 2400, 1450]]
},
{
  id: "planar-1lmin", nick: "Planar CO2 reactor", family: "gad", year: "2026",
  title: "1 L/min planar CO2 reactor, first layout",
  kind: "Mechanical design study after a published reactor",
  short: "Flat-electrode, quartz-sided discharge head after Ivanov et al. (2023), placed in a glass collection chamber with coolant penetrations and an exhaust port. 111 solids.",
  model: { glb: "assets/models/planar-1lmin.glb", lift: ["washer|gasket|face seal|lug nut|jam nut"], glass: "^Glass collection chamber|quartz window",
    layers: [["Glass chamber", "^Glass collection chamber", true]],
    notes: [["^E1 - left blade", "Blades 80 × 35 × 3 mm · 3.5 mm minimum gap"], ["^Glass collection chamber", "Collection chamber 160 OD × 150 ID × 122"]] },
  parts: 111, envelope: [198, 198, 286],
  facts: [
    ["Electrodes", "Two diverging blades, 80 × 35 × 3 mm each; pointed profiles follow Fig. 2(a) of the source"],
    ["Minimum gap", "3.5 mm"],
    ["Gas channel", "3 mm, between two quartz plates about 2 mm thick"],
    ["Gas inlet", "6 × 3 mm rounded opening below the throat"],
    ["Collection chamber", "Glass, 160 OD × 150 ID × 122 mm (about 2.16 L gross)"],
    ["CAD envelope", "198 × 198 × 286 mm"]
  ],
  notes: [
    "The source study (Sofia University and University of Antwerp) used a flat-electrode, quartz-sided device with two 50 × 10 × 1.5 mm magnets. The electrode contours and the magnet and window positions in this model are reconstructed from Fig. 2.",
    "Rev B later kept the 80 mm profile, 3.5 mm gap and 3 mm channel and replaced the large collector with an 11.24 mL process path."
  ],
  status: "Mechanical design study. Not powered or flow-tested.",
  sources: [["Ivanov et al. (2023). Journal of CO2 Utilization 67, 102300. Section 2.1 and Fig. 2.", DOI("10.1016/j.jcou.2022.102300")]],
  details: [
    ["blades", "Inside the chamber: the electrode blades behind the quartz window, with glass and front cooling hidden"],
    ["under", "Underside: gas inlet and the two electrical feedthroughs"],
    ["nozzle", "Cut at the middle: the nozzle slot leads the gas into the gap between the blades"]
  ],
  renders: [["connections.webp", "Chamber, cooling, gas connections and electrode terminals", 1640, 1080], ["planar-head.webp", "Low-flow planar head: open channel and assembled head", 1862, 1184]]
},
{
  id: "reverse-vortex-gap", nick: "Reverse-vortex head", family: "gad", year: "2026",
  title: "Reverse-vortex gliding arc head",
  kind: "Reconstruction of a published reactor",
  short: "Single reverse-vortex plasmatron head for pure CO2 after the 2017 Antwerp study: closed cathode cup, six tangential jets, 3 mm electrode gap and a 7.08 mm outlet.",
  model: { glb: "assets/models/reverse-vortex-gap.glb", cut: "z",
    notes: [["^Cathode cup$", "Cathode cavity Ø17.50 × 20.30 mm"], ["^Outlet anode$", "Outlet bore Ø7.08 × 16.30 mm"], ["^Swirl insert$", "6 × Ø1.60 mm tangential jets"]] },
  parts: 4, envelope: [55, 48, 43.1],
  facts: [
    ["Cathode cavity", "Ø17.50 × 20.30 mm"],
    ["Outlet bore", "Ø7.08 × 16.30 mm"],
    ["Electrode gap", "3.00 mm nominal"],
    ["Tangential jets", "6 × Ø1.60 mm"],
    ["Parts", "Cathode cup, swirl insert, outlet anode, feed collar"],
    ["Source flow range", "10–22 Ln/min"],
    ["Source benchmark", "8.6% single-pass conversion at 30% plasma-energy efficiency with the 7.08 mm outlet, under one condition"]
  ],
  notes: [
    "Gas enters the six side passages with the same swirl direction, runs toward the closed end along the wall, then returns through the core to the smaller outlet.",
    "At a fixed gas state and a fixed total inlet area, 1 L/min gives about one tenth of the mean inlet velocity at 10 L/min."
  ],
  status: "The active dimensions come from a specific experimental series. Outside diameters, holder details and service interfaces need drawings for manufacture; ignition, vortex formation, pressure drop, seal temperature and conversion still need tests.",
  calc: "vortex",
  sources: [["Ramakers, Trenchev, Heijkers, Wang and Bogaerts (2017). Gliding Arc Plasmatron: Providing an Alternative Method for Carbon Dioxide Conversion. ChemSusChem 10, 2642–2652. Supported by dimensions from the group’s companion modelling paper and thesis.", DOI("10.1002/cssc.201700589")]],
  details: [
    ["swirl", "Swirl insert cut at half height: six tangential bores, 1.60 mm wide"],
    ["gap", "Cut along the axis: cathode cup, swirl insert and outlet anode"],
    ["under", "The closed head, seen from the side of the outlet"]
  ],
  renders: [["sections.webp", "Axial cutaway and transverse inlet section", 1600, 960]]
},
{
  id: "three-pass-mw", nick: "Three-pass MW reactor", family: "mw", year: "2026",
  title: "Three-pass microwave catalytic reactor, rev 2.0",
  kind: "Own concept design",
  short: "Serpentine gas path: up through a quartz microwave plasma tube, down through a sealed annular catalyst bed, then up an outer annulus cooled by a jacket. 42 named products in an AP242 STEP.",
  model: { glb: "assets/models/three-pass-mw.glb", lift: ["^(18|21|32|34)_", "^31_"], cut: "z",
    glass: "QUARTZ_PLASMA_RISER|SAPPHIRE_WINDOW", ghost: "^R0\\d_",
    layers: [["Flow regions R01–R08", "^R0\\d_", false], ["Pressure shell and jacket", "^(01_PRESSURE_SHELL|20_EXTERNAL_COOLING_JACKET|21_COOLING|22_COOLING)", true], ["Catalyst pellets", "PELLETS", true]],
    notes: [["^08_QUARTZ", "Quartz tube OD 76 / ID 68 mm · pass 1 up"], ["^13_LOWER_CATALYST", "Retainer · 72 × Ø7.5 mm holes"], ["^16_WR340", "WR-340 · 86.36 × 43.18 mm"], ["^01_PRESSURE_SHELL", "Shell OD 180 / ID 168 · 420 high"]] },
  parts: 42, envelope: [418, 253, 590],
  facts: [
    ["Pressure shell", "OD 180 / ID 168 mm, 420 mm straight height"],
    ["Hot-core quartz tube", "OD 76 / ID 68 mm"],
    ["Catalyst bed", "Effective radii 40–63 mm; 23 mm radial thickness, 196 mm high"],
    ["Third-pass annulus", "16 mm radial gap"],
    ["External cooling jacket", "OD 216 mm"],
    ["Main flanges", "OD 220 × 12 mm"],
    ["Microwave interface", "WR-340 nominal, 86.36 × 43.18 mm"],
    ["Catalyst retainers", "72 × Ø7.5 mm holes each; design void fraction 0.42"],
    ["Internal volumes", "Core 1.271 L · catalyst 1.459 L gross (0.613 L void at ε = 0.42) · third pass 1.948 L"],
    ["Overall envelope", "418 × 253 × 590 mm"]
  ],
  notes: [
    "Feed enters the bottom nozzle and rises through the 68 mm-ID quartz microwave/plasma tube. At the sealed internal cap the hot gas turns 180° and flows down through the sealed annular catalyst cartridge. Beneath the lower retainer it turns outward and rises through the outer process annulus, where a separate coolant jacket removes heat before the product leaves through the top nozzle.",
    "Two solid radial sleeves close the inner and outer edge gaps of the catalyst, so the second-pass gas goes through the bed rather than around it. Four alternating half-ring baffles guide the coolant from the low inlet to the high outlet.",
    "Added detail: WR-340 waveguide and flange, alumina microwave window and clamp frame, sapphire OES viewport, three closed-end axial thermowells with compression glands, flanged coolant nozzles, conical lower-turn flow guide, three-point stand and representative ring pellets. Bodies R01–R08 are analysis volumes; switch on “Flow regions” to see them."
  ],
  status: "Detailed concept model, not a fabrication-ready pressure vessel. The stream check confirms a connected three-pass route and nominal turnaround and distributor areas; it does not calculate pressure drop, temperature, residence time, reaction, electromagnetic field or coolant duty.",
  flow: [
    ["Bottom inlet nozzle", 314, 11.56], ["Pass 1: 68 mm-ID hot core", 3632, 1.00], ["Upper turnaround throat", 6195, 0.59],
    ["Each perforated distributor", 3181, 1.14], ["Catalyst effective void (ε = 0.42)", 3126, 1.16], ["Lower turnaround throat", 6635, 0.55],
    ["Pass 3: cooled outer annulus", 7640, 0.48], ["Top product outlet", 616, 5.90]
  ],
  sources: [],
  details: [
    ["bed", "Catalyst bed between its hole plates, and the turn of the gas above it"],
    ["plasma", "Plasma zone in the quartz tube, at the height of the waveguide"],
    ["closed", "The closed reactor, from the side of the waveguide"]
  ],
  renders: [["exterior.webp", "Exterior: pressure hardware, cooling circuit and WR-340 interface", 3200, 2400], ["cutaway.webp", "Half section with the flow volumes R01–R08", 3200, 2400], ["cutaway-flow.webp", "Longitudinal cutaway of the verified flow route", 3200, 2400], ["flow-section.webp", "Flow-stream check with the area balance", 3279, 2274, "#f4f8f9"]],
  project: null
},
{
  id: "mw-co2-plasma", nick: "MW CO2 plasma torch", family: "mw", year: "2026",
  title: "2.45 GHz microwave CO2 plasma torch with O2 membrane",
  kind: "Evidence-based rebuild of a published torch",
  short: "Parametric rebuild following the MUEGGE/Stuttgart-derived 2.45 GHz torch used in the Max Planck IPP CO2 work: WR340 chain, 43 mm resonator, reverse-vortex head, Ø5 mm nozzle and a 21-fiber LCCF oxygen-permeation module.",
  model: { glb: "assets/models/mw-co2-plasma.glb", lift: ["circulator|coupler|tuner|penetration collar|feedthrough panel|sample pump|Four-post|microwave supports|extraction spigot|hinges|cross flanges|seal jackets|tangential feeds", "flanged interconnect|enclosure frame|Post-membrane gas tube"],
    glass: "^Quartz discharge tube", screen: "RF-screen proxy",
    layers: [["Safety enclosure", "enclosure frame|RF floor|panel|RF-screen|penetration collar|collars|service door|hinges|handle|RF overlap|interlock|extraction spigot|Vent 360|honeycomb", false]],
    notes: [["^Quartz discharge tube", "Quartz tube OD 30 / ID 26 mm"], ["^Cylindrical resonator", "43 mm cavity · 3 optical slots"], ["^Default Cu nozzle", "Nozzle Ø5 × 8 mm"], ["^21 LCCF", "21 LCCF fibers · OD 1.20 / ID 0.88"], ["^2.45 GHz", "2.45 GHz generator"]] },
  parts: 57, envelope: [1120, 610, 715],
  facts: [
    ["Microwave frequency", "2.45 GHz (documented)"],
    ["Waveguide", "WR340, 86.36 × 43.18 mm internal"],
    ["Cylindrical cavity", "43 mm high with 3 optical slots of 5.5 × 43 mm (documented)"],
    ["Quartz tube", "OD 30 / ID 26 mm (documented)"],
    ["Ignition tip", "Ø15 × 12 mm cylinder + 8 mm cone, axially adjustable (documented)"],
    ["Vortex jets", "4 × Ø4.0–4.3 mm ID (documented); 4 × Ø1.5 mm low-flow option"],
    ["Research nozzle", "Ø5 mm throat, 8 mm long (documented)"],
    ["LCCF membrane", "21 fibers, OD 1.20 / ID 0.88 mm, ≈210 mm long, 5 rows (documented)"],
    ["Enclosure", "385 × 440 × 678 mm outer (assumed)"],
    ["Model", "57 named physical objects; CAD envelope 1120 × 610 × 715 mm"]
  ],
  notes: [
    "Process chain: CO2 → mass-flow control → tangential reverse-vortex head → quartz plasma zone → removable Ø5 mm nozzle → hot LCCF membrane module → bulk water cooler → cold sampling tee → filter and flow control → analyzers → back-pressure control → closed process exhaust. Microwave chain: generator → circulator and water load → power coupler → 3-stub tuner → WR340 → cylindrical cavity with adjustable igniter.",
    "The membrane section is oxygen permeation, not adsorption. The demonstrated 21-fiber module removed only about 4.8% of the available oxygen under its best reported condition, so it is not shown as a complete O2-removal solution.",
    "Validation: all 57 FreeCAD BREP shapes valid; the gas-path volume and the Ar/O2 permeate path are each one connected solid; the door sweep has zero modelled intersection with eight audited process and cooling systems. Switch on “Safety enclosure” to see the reaction-area cage; all of its geometry is assumed."
  ],
  status: "Concept and coordination model, not a fabrication-ready pressure, ventilation or microwave system. Dimensions marked documented come from primary sources; the rest are CAD choices that need engineering review.",
  sources: [
    ["D’Isa, Carbone, Hecimovic and Fantz (2020). Performance analysis of a 2.45 GHz microwave plasma torch for CO2 decomposition in gas swirl configuration. Plasma Sources Science and Technology 29, 105009.", "https://arxiv.org/abs/1912.11414"],
    ["Hecimovic, D’Isa, Carbone and Fantz (2022). Enhancement of CO2 conversion in microwave plasmas using a nozzle in the effluent. Journal of CO2 Utilization 57, 101870.", "https://pure.mpg.de/pubman/item/item_3366335_4/component/file_3367342/Hecimovic_Enhancement.pdf"],
    ["Hecimovic et al. (2023). Fast gas quenching of microwave plasma effluent for enhanced CO2 conversion. Journal of CO2 Utilization 71, 102473.", "https://pure.mpg.de/view/item_3509357"],
    ["Antunes et al. (2023). Proof of Concept for O2 Removal with Multiple LCCF Membranes Accommodated in the Effluent of a CO2 Plasma Torch. ACS Sustainable Chemistry & Engineering 11, 15984–15993.", DOI("10.1021/acssuschemeng.3c04862")],
    ["Kiefer et al. (2024). CO2 dissociation using a lab-scale microwave plasma torch: An experimental study in view of industrial application. Chemical Engineering Journal 481, 148326.", "https://opus.bibliothek.uni-augsburg.de/opus4/frontdoor/deliver/index/docId/110559/file/1-s2.0-S1385894723070584-main.pdf"]
  ],
  details: [
    ["core", "Reactor core: vortex head, quartz tube, resonator and membrane cross, with the enclosure frame hidden"],
    ["line", "Microwave line, from right to left: generator, circulator with its water-cooled load, three-stub tuner and power coupler, with the side and rear panels hidden"],
    ["gas", "Below the membrane cross: water cooler and process outlet, and to the left the sample line with filter, condensate trap, pump and gas analyzer. Frames and rear panels are hidden"]
  ],
  renders: [["modules.webp", "Assembly overview coloured by module", 3200, 2200], ["core.webp", "Reactor core close-up: resonator, vortex head, nozzle and membrane cross", 3200, 2200]]
},
{
  id: "tubular-dbd", nick: "Tubular DBD ports", family: "dbd", year: "2026",
  title: "Tubular DBD reactor with slim threaded gas ports",
  kind: "Own prototype design",
  short: "Printed inlet and outlet adapters for a 17 mm quartz tube, with direct-contact rounded internal threads that grip 6.35 mm PFA gas tubing. Includes the earlier port iterations.",
  model: { glb: "assets/models/slim-threaded-ports.glb", cut: "z", view: [-0.6, 0.62, 1.15],
    notes: [["^INLET", "Inlet · quartz socket 17 OD / 13.5 ID"], ["^PART D", "Outlet · 25 mm PFA socket, 1.50 mm pitch"]] },
  versions: [
    ["Slim threaded ports, 2026-10-05", "assets/models/slim-threaded-ports.glb", {}],
    ["Inserted tube-port layout", "assets/models/tubular-dbd-ports.glb", { glass: "^Tube |GL14 ", ghost: "REFERENCE" }],
    ["Reinforced gas port, 60°", "assets/models/tubular-reinforced-60deg.glb", {}],
    ["Single inlet, equal diameters", "assets/models/tubular-single-inlet.glb", {}],
    ["Plasma master v8, two parts", "assets/models/tubular-v8-two-parts.glb", {}]
  ],
  parts: 2, envelope: null,
  facts: [
    ["Quartz tube sockets", "17 OD / 13.5 ID, with O-ring grooves"],
    ["Gas tube", "Swagelok PFA-T4-047-100: OD 6.35, wall 1.1938, ID 3.9624 mm"],
    ["Socket insertion depth", "25.00 mm"],
    ["Internal thread", "Custom rounded right-hand helix, pitch 1.50, crest radius 0.25 mm"],
    ["Nominal radial interference", "0.075 mm against a 6.35 mm tube"],
    ["Upper port", "OD 11.00 mm; mouth Ø7.50 with a 0.50 mm, 45° chamfer"],
    ["Flow opening at tube stop", "Ø4.00, smooth transition to 4.80 mm"],
    ["Bodies", "Inlet 27,246 mm³ (145 faces), outlet 30,986 mm³ (97 faces); each a valid closed single solid"]
  ],
  notes: [
    "Each body is printed as one solid and the gas tube inserts directly into the port; no separate printed cap or fitting is included. The rounded helix is a new direct-contact prototype, not the earlier 1/8-27 NPT fitting thread.",
    "The project’s presentation uses these adapters around a quartz tube for a proposed water-splitting experiment. In that animation the tube length, the inner and outer electrodes and the active discharge region are illustrative, because the adapter files do not define a complete electrical assembly.",
    "The version selector shows the earlier port and body iterations from the same design folder. The inserted tube-port layout names an NS19/26 300 mm straight tube with GL14 head and tail; its caps, compression packs and inserted 6.35 mm tubes are reference parts."
  ],
  status: "Experimental printed fittings. Insertion torque, tube damage, pull-out resistance, leakage, creep and printing tolerances are untested, and no pressure, temperature, service-life or sealing rating is assigned. The animation illustrates the intended concept, not a recorded experiment or a verified hydrogen yield.",
  sources: [],
  details: [
    ["thread", "Gas port of the inlet cut open: the rounded internal thread for the 6.35 mm gas tube"],
    ["outlet", "Outlet cut open: socket for the quartz tube with its O-ring groove, and the threaded gas port"],
    ["ends", "The mouths of the two adapters"]
  ],
  renders: [["slim-ports.webp", "Slim gas ports: inlet and outlet with section views of the internal thread", 1800, 1430, "#f4f8f9"], ["assembled.webp", "Presentation assembly (tube length and electrodes illustrative)", 3840, 1540, "#0c192a"], ["exploded.webp", "Exploded presentation assembly", 3840, 1540], ["cross-section.webp", "Proposed coaxial discharge, schematic cross-section", 2000, 2000]],
  videos: [["assets/media/tubular-dbd-rotation.mp4", "assets/media/tubular-dbd-rotation.webp", "Rotation of the presentation assembly", 1920, 770], ["assets/media/tubular-dbd-cutaway_flow.mp4", "assets/media/tubular-dbd-cutaway_flow.webp", "Intended inlet-to-outlet route (schematic, not CFD)", 1920, 770], ["assets/media/tubular-dbd-plasma_closeup.mp4", "assets/media/tubular-dbd-plasma_closeup.webp", "Plasma close-up (explanatory graphic, not a measured discharge)", 1920, 580]]
}
];

export const designById = id => DESIGNS.find(d => d.id === id);
