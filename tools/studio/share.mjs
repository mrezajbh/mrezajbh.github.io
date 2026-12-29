// Render the homepage link preview from the same local master as the gallery.
// Run from the repository root after rendering mrgap-five-node.
import {readFileSync, writeFileSync} from "node:fs";
import {createCanvas, GlobalFonts, loadImage} from "@napi-rs/canvas";
import woff from "wawoff2";

const font = await woff.decompress(readFileSync("assets/fonts/archivo-var.woff2"));
if (!GlobalFonts.register(Buffer.from(font), "StudioArchivo")) throw Error("Archivo did not load");
const model = await loadImage(".git/studio/mrgap-five-node.png");
const canvas = createCanvas(1200, 630), ctx = canvas.getContext("2d");
const background = ctx.createRadialGradient(860, 325, 0, 860, 325, 460);
background.addColorStop(0, "#363c49");
background.addColorStop(1, "#101216");
ctx.fillStyle = background;
ctx.fillRect(0, 0, 1200, 630);
for (let x = 420; x < 1200; x += 22) {
  for (let y = 8; y < 630; y += 22) {
    const falloff = Math.hypot((x - 860) / 450, (y - 315) / 350);
    ctx.fillStyle = `rgba(230,235,255,${Math.max(0, 1 - falloff) * 0.19})`;
    ctx.fillRect(x, y, 1.6, 1.6);
  }
}
ctx.imageSmoothingQuality = "high";
ctx.drawImage(model, 488, 57, 688, 516);

function label(text, weight, size, spacing, x, y, colour) {
  ctx.font = `${weight} ${size}px StudioArchivo`;
  ctx.letterSpacing = spacing + "px";
  ctx.fillStyle = colour;
  ctx.fillText(text, x, y);
  return x + ctx.measureText(text).width;
}
const paper = "#f4f4f6", orange = "#ff693c";
const right = label("MRJ", 900, 38, -2, 65, 98, paper);
ctx.fillStyle = orange;
ctx.beginPath();
ctx.arc(right + 7, 94, 4.5, 0, Math.PI * 2);
ctx.fill();
label("Mohammadreza", 650, 68, -3.4, 60, 294, paper);
label("Jahanbakhsh", 650, 68, -3.4, 60, 363, paper);
ctx.fillStyle = orange;
ctx.fillRect(66, 543, 42, 3);
label("mrezajbh.dk", 540, 25, -0.5, 125, 553, "#c8cbd2");
writeFileSync("assets/img/studio/share.jpg", canvas.toBuffer("image/jpeg", 94));
