// The old map of the game by the clock: what does not belong to the player yet lies on paper, drawn in ink (functions OLD, wash and veil in shaders.js). It comes alive where the border runs over it.
// Here are the drawings on its sea, all four painted by a program (pictures old.avif and old.webp, four cells side by side). They are decoration.
export const PICTURES=["compass rose","ship","whale","sea serpent"];
// for each: its middle (km east and north on the map), half of its size, and which picture it is, counted from 1; below zero: it looks the other way. North is up on the map, so the compass rose is never turned
export const DRAWN=[[151,-93,21,1],[72,112,20,2],[-98,192,31,3],[-222,28,36,4],[-214,-78,27,-2],[222,-98,22,2],[-268,150,30,-3]];
