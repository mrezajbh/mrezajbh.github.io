// The pictures of the pieces on the board, made in Blender (project files, website/game/v9/art): do not edit by hand, the packing script writes this file.
// Files: assets/img/game/one/pieces.avif|webp (day), pieces-n.avif|webp (same layout, black, only the light of windows and lamps: add it at night), cards.avif|webp (large pictures).
// All tiles stand upright on the board: draw them with S px for one unit of the board and with the pixel (AX,AY) on the middle of the base. No tile has a base of its own.
export const P={
  W:1664,H:1360,            // size of the atlas in px
  TW:208,TH:240,AX:104,AY:172,S:.88, // small tiles; S: px of the atlas for one unit of the board (3900 units = width of Denmark's board)
  at:{wm:[0,0],ww:[1,0],st:[2,0],co:[3,0],tu:[4,0],la:[5,0],oi:[6,0],nu:[7,0],ga:[0,1],wl:[1,1],wo:[2,1],se:[3,1],su:[4,1],ca:[5,1],ba:[6,1],fx:[7,1],site1:[0,2],site2:[1,2],mast:[2,2],ship1:[3,2],ship2:[4,2],horse:[5,2],cars:[6,2]}, // [column,row]: x=column*TW, y=row*TH
  big:{TW:304,TH:320,AX:152,AY:206,at:{town0a:[0,720],town1a:[304,720],town2a:[608,720],town3a:[912,720],town4a:[1216,720],town0b:[0,1040],town1b:[304,1040],town2b:[608,1040],town3b:[912,1040],town4b:[1216,1040]}}, // towns by age 0 to 4, a: small town, b: city. [x,y] in px of the atlas, same S
  box:{wm:[24,62,189,239],ww:[27,89,200,240],st:[31,35,198,240],co:[26,26,193,240],tu:[22,96,193,240],la:[27,32,191,240],oi:[27,21,193,240],nu:[25,33,193,240],ga:[27,25,195,240],wl:[30,34,194,240],wo:[27,32,193,240],se:[23,27,194,240],su:[27,106,190,240],ca:[28,85,201,238],ba:[27,99,193,240],fx:[25,46,196,240],site1:[35,70,190,239],site2:[33,48,190,240],mast:[48,75,160,222],ship1:[30,109,181,214],ship2:[28,114,187,215],horse:[42,130,175,214],cars:[34,135,180,209],town0a:[68,129,246,286],town1a:[68,101,244,288],town2a:[73,110,246,283],town3a:[73,104,245,286],town4a:[70,82,245,288],town0b:[44,106,269,310],town1b:[43,78,273,304],town2b:[43,91,271,308],town3b:[40,69,274,310],town4b:[46,14,270,311]}, // the part of the tile that is not empty, [x0,y0,x1,y1] in px of the tile: only this part is drawn
  // Rotors: tiles of their own, seen from the front, hub in the middle. rot.D px of the tile (RW wide) are the circle of the blade tips.
  // Draw: turn the tile, then flatten it to .423 of its height, side of the tile in units = d*RW/D, middle on the hub. They turn clockwise.
  rot:{RW:144,RH:144,D:136,at:{'r-wm':[1520,720],'r-la':[1520,864],'r-wl':[1520,1008],'r-se':[1520,1152]}}, // [x,y] in px of the atlas
  rotor:{ // for every piece with rotors: which tile, d: diameter in units, hubs [x,y] in px of the tile of the piece (draw them after the tile)
    wm:{tile:'r-wm',d:198,hubs:[[104,113.8]]},
    la:{tile:'r-la',d:172,hubs:[[86.1,91.4]]},
    wl:{tile:'r-wl',d:120,hubs:[[66.2,98.1],[108.4,59.6],[142.7,101]]},
    se:{tile:'r-se',d:120,hubs:[[67,88.4],[109.3,53.9],[139.2,100.8]]}},
  smoke:{st:[[139.3,52.5]],co:[[58.9,70],[71,43.3]],oi:[[120.8,36.8]],ga:[[143.5,40.5]],wo:[[135.9,46.8]],ship1:[[94.5,129.9]],town1a:[[199,113.4]],town1b:[[216.4,90.5]]} // tops of the chimneys, [x,y] in px of the tile
};
// Large pictures for cards: x=(i%COLS)*TW, y=(i/COLS|0)*TH with i=order.indexOf(kind)
export const CARD={TW:360,TH:300,COLS:5,order:["wm","ww","st","co","tu","la","oi","nu","ga","wl","wo","se","su","ca","ba","fx"]};
