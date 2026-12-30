// The pictures of level 2: chemical works, goods and crowns, made in Blender: do not edit by hand, the packing script writes this file.
// Files: assets/img/game/one/works.avif|webp (day), works-n.avif|webp (same layout, black, only the light of windows, flames and lamps: add it at night), workcards.avif|webp (large pictures), goods.avif|webp (goods, crowns, seal, book).
// Same scale and anchor as pieces.js: S px of the atlas for one unit of the board, pixel (AX,AY) on the middle of the base. No tile has a base of its own; nothing turns, so rotor is empty.
export const P={
  W:832,H:720,TW:208,TH:240,AX:104,AY:172,S:.88,
  at:{ar:[0,0],am:[1,0],'am-g':[2,0],'am-w':[3,0],hy:[0,1],me:[1,1],pl:[2,1],ship3:[3,1],field0:[0,2],field1:[1,2],sack:[2,2]}, // [column,row]: x=column*TW, y=row*TH
  // ar arc works · am ammonia works with coke, am-g with natural gas, am-w with water and power · hy hydrogen store · me methanol works · pl plasma works · ship3 freight ship with a green tank · field0 thin field, field1 full field · sack sacks of fertiliser
  box:{ar:[20,52,196,240],am:[21,25,194,240],'am-g':[22,25,194,240],'am-w':[18,25,194,240],hy:[27,74,194,240],me:[20,27,196,240],pl:[25,65,196,240],ship3:[23,119,189,218],field0:[24,104,195,240],field1:[25,98,197,240],sack:[31,107,186,237]}, // the part of the tile that is not empty, [x0,y0,x1,y1] in px of the tile: only this part is drawn
  rotor:{},
  smoke:{am:[[54.5,70.7]],'am-g':[[53.3,65.9]]} // tops of the chimneys, [x,y] in px of the tile; the others have no chimney
};
// Large pictures for cards: x=(i%COLS)*TW, y=(i/COLS|0)*TH with i=order.indexOf(kind)
export const CARD={TW:360,TH:300,COLS:4,order:["ar","am","am-g","am-w","hy","me","pl"]};
// Goods and crowns, tiles of T x T px, transparent: bread, fuel, power are the goods; energy, tech, goods are the three crowns; patent is the seal, book the lab book
export const GOODS={T:240,COLS:4,order:["bread","fuel","power","energy","tech","goods","patent","book"]};
