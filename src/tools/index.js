// The tools of mrezajbh.dk: every box with data-tool on a page is filled by its tool.
import {mount as equilibrium} from "./equilibrium-ui.js";
import {mount as plant} from "./plant-ui.js";
import {mount as cost} from "./cost-ui.js";
const TOOLS = {equilibrium, plant, cost};
for (const el of document.querySelectorAll("[data-tool]")) TOOLS[el.dataset.tool]?.(el);
