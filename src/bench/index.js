// The process bench of the home page, and the calculator on the page of one unit.
import {mountBench} from "./ui.js";
export {mountBench};
export {UNITS} from "./units.js";
// the page of one unit: the calculator starts by itself
if(typeof document!=="undefined")for(const el of document.querySelectorAll(".bench[data-solo]"))mountBench(el);
