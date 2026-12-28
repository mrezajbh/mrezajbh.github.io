// The tools of mrezajbh.dk: every box with data-tool on a page is filled by its tool.
import {mount as equilibrium} from "./equilibrium-ui.js";
import {mount as plant} from "./plant-ui.js";
import {mount as cost} from "./cost-ui.js";
import {mount as gas} from "./gas-ui.js";
import {mount as methanol} from "./methanol-plant-ui.js";
import {mount as chip} from "./chip-ui.js";
import {mount as absorb} from "./absorb-ui.js";
import {mount as melt} from "./melt-ui.js";
import {wideTables} from "./ui.js";
const TOOLS = {equilibrium, plant, cost, gas, methanol, chip, absorb, melt};
for (const el of document.querySelectorAll("[data-tool]")) {
  const mount = TOOLS[el.dataset.tool];
  if (mount) { mount(el); wideTables(el); }
}
