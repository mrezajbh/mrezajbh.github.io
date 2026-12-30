// Pictures of the molecules and of the seven reactors. Made in Blender for this game: do not edit by hand, the packing script writes this file.
// mol.avif|webp: one row for each molecule, 12 frames of a tumbling turn that closes in a loop (after the last frame comes the first again).
// Draw: ctx.drawImage(img, i*MOL.T, MOL.at.H2O*MOL.T, MOL.T, MOL.T, x-s/2, y-s/2, s, s) with i=0..MOL.N-1. The middle of the tile is the centre of mass.
// Do not turn the tiles: the light always comes from the upper left. All molecules and atoms have the same scale: MOL.A px of the tile for one angstrom.
// H, O, N, C are single atoms (row i differs only in the highlight).
export const MOL={T:96,N:12,W:1152,H:1344,A:21.55,at:{H2:0,O2:1,N2:2,H2O:3,NO:4,NH3:5,CO:6,CO2:7,CH4:8,CH3OH:9,H:10,O:11,N:12,C:13},
  r:{H2:21,O2:31,N2:31,H2O:33,NO:32,NH3:35,CO:34,CO2:43,CH4:37,CH3OH:46,H:14,O:19,N:19,C:21}}; // r: half the width of the largest frame in px of the tile (for walls and collisions)
// mol-big.avif|webp: each molecule once, large, with a see-through ground: x=(i%COLS)*T, y=(i/COLS|0)*T with i=order.indexOf(name); one scale, A px for one angstrom.
export const BIG={T:240,COLS:5,W:1200,H:480,A:58.62,order:["H2","O2","N2","H2O","NO","NH3","CO","CO2","CH4","CH3OH"],
  w:{H2:108,O2:160,N2:156,H2O:160,NO:158,NH3:164,CO:162,CO2:222,CH4:168,CH3OH:204},h:{H2:88,O2:126,N2:126,H2O:122,NO:126,NH3:132,CO:130,CO2:134,CH4:176,CH3OH:176}}; // w, h: size of the picture inside its tile in px (it stands in the middle)
// v-<id>.avif|webp, 1074 x 660 px: the empty chamber of each reactor as parts of the picture (0..1). The program draws the moving molecules inside.
export const BOX={water:{x:0.1853,y:0.1652,w:0.6294,h:0.6106},arc:{x:0.1853,y:0.1652,w:0.6294,h:0.6106},ammonia:{x:0.1853,y:0.1652,w:0.6294,h:0.6106},gas:{x:0.1853,y:0.1652,w:0.6294,h:0.6106},cell:{x:0.1853,y:0.1652,w:0.6294,h:0.6106},methanol:{x:0.1853,y:0.1652,w:0.6294,h:0.6106},plasma:{x:0.1853,y:0.1652,w:0.6294,h:0.6106}};
// The pictures already show plates, wire, meter or lamp, membrane, coil and grains: do not draw these again when the picture is there.
// water: hydrogen belongs to the left plate (twice as many bubbles), oxygen to the right one. cell: hydrogen comes from the left (white ring), oxygen from the right (red ring).
// Where the reaction happens, as parts of the picture. top: surface of the lye. water, cell: x of the faces of the two plates (l, r), m: the membrane; bed: y of the top of the grains; c: middle of the flame, r: its radius as part of the WIDTH.
export const ACT={water:{l:0.19,r:0.81,top:0.348},arc:{c:[0.5,0.47],r:0.16},ammonia:{bed:0.772},gas:{bed:0.772},cell:{l:0.182,r:0.818,m:0.5},methanol:{bed:0.772},plasma:{c:[0.5,0.49],r:0.16}};
// The way of the wire in the pictures of water and cell, from the left plate over the meter (or the lamp) to the right plate: [[x,y],...] as parts of the picture, for the electrons.
export const WIRE={water:[[0.152,0.059],[0.164,0.06],[0.175,0.06],[0.187,0.06],[0.2,0.061],[0.216,0.063],[0.233,0.068],[0.252,0.073],[0.273,0.079],[0.293,0.084],[0.314,0.088],[0.336,0.093],[0.359,0.097],[0.38,0.1],[0.4,0.102],[0.416,0.101],[0.429,0.099],[0.442,0.095],[0.455,0.091],[0.463,0.089],[0.537,0.089],[0.545,0.091],[0.558,0.095],[0.571,0.099],[0.584,0.101],[0.6,0.102],[0.62,0.1],[0.641,0.097],[0.664,0.093],[0.686,0.088],[0.707,0.084],[0.727,0.079],[0.748,0.073],[0.767,0.068],[0.784,0.063],[0.8,0.061],[0.813,0.06],[0.825,0.06],[0.836,0.06],[0.848,0.059]],cell:[[0.13,0.086],[0.131,0.079],[0.131,0.072],[0.132,0.065],[0.133,0.059],[0.137,0.055],[0.141,0.051],[0.147,0.049],[0.154,0.048],[0.163,0.047],[0.173,0.047],[0.184,0.048],[0.197,0.05],[0.213,0.052],[0.231,0.056],[0.254,0.061],[0.28,0.068],[0.308,0.076],[0.335,0.082],[0.359,0.088],[0.382,0.092],[0.403,0.097],[0.422,0.1],[0.439,0.102],[0.453,0.104],[0.464,0.104],[0.472,0.103],[0.479,0.102],[0.488,0.101],[0.512,0.101],[0.52,0.102],[0.528,0.103],[0.536,0.104],[0.547,0.104],[0.561,0.102],[0.578,0.1],[0.597,0.097],[0.619,0.092],[0.641,0.088],[0.665,0.082],[0.692,0.076],[0.72,0.068],[0.747,0.061],[0.769,0.056],[0.787,0.052],[0.803,0.05],[0.816,0.048],[0.827,0.047],[0.837,0.047],[0.846,0.048],[0.853,0.049],[0.859,0.051],[0.863,0.055],[0.867,0.059],[0.869,0.065],[0.869,0.072],[0.87,0.079],[0.87,0.086]]};
// The colours of the balls: for sparks, small atoms and the fallback without pictures.
export const TINT={H:'#f3f5f4',O:'#e23a2c',N:'#3b78ee',C:'#717b87'};
/* Shapes of the molecules (lengths in angstrom, angles in degrees; measured in the gas):
  H2 0.741, O2 1.208, N2 1.098, NO 1.154, CO 1.128: NIST CCCBDB, table of diatomic bond lengths, https://cccbdb.nist.gov/diatomicexpbondx.asp
  H2O: O-H 0.958, H-O-H 104.5 (equilibrium). CH4: C-H 1.092, drawn as a regular tetrahedron. CH3OH: C-O 1.421, O-H 0.963, C-H 1.094, C-O-H 108.0, H-C-H 108.5
    (substitution structures; drawn with the three hydrogens of the CH3 group staggered to the O-H; a third angle of 3.2 degrees, whose name was not readable in the source, is left out):
    Harmony and others, J. Phys. Chem. Ref. Data 8, 619 (1979), https://srd.nist.gov/jpcrdreprint/1.555605.pdf
  NH3: N-H 1.012, H-N-H 106.7. CO2: C-O 1.162, straight. No page that prints these lengths could be opened (the lists of the NIST CCCBDB that were tried show no values). They were checked by calculation
    with measured numbers of the open program RADIS 0.17.1 (pypi.org/project/radis): CO2 from its rotation constant 0.39022 cm-1 (Klarenaar and others 2017, doi 10.1088/1361-6595/aa902e, in radis/db/CO2/klarenaar2017.json): 1.162.
    NH3: the shape drawn here gives a rotational partition sum of 1,682 at 296 K, HITRAN has 1,725 with the vibrations (radis/db/molparam.txt); it grows with the third power of the length, so the length is right within about 1 %. The angle alone was not checked.
  Van der Waals radii: H 1.10, C 1.70, N 1.55, O 1.52: Mantina and others, "Consistent van der Waals Radii for the Whole Main Group" (2009), doi 10.1021/jp8111556, read in
    https://www.github.com/MolSSI/QCElemental/blob/master/qcelemental/data/mantina_2009_vanderwaals_radii.py
  Distances between the atoms are true to scale. The radii of the balls are drawn with the factor 0.55, so that every atom can be seen; in full size the balls would hide each other.
  The usual colours: hydrogen white, oxygen red, nitrogen blue, carbon dark grey (atoms have no colour).
*/
