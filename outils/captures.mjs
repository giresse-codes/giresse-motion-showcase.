import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import path from "path";
const [,, comp, out, ...frames] = process.argv;
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const composition = await selectComposition({ serveUrl, id: comp });
for (const fr of frames) {
  await renderStill({ composition, serveUrl, output: `${out}/f${String(fr).padStart(4,"0")}.png`, frame: Number(fr), scale: 0.5, chromiumOptions: { gl: "angle" } });
}
console.log("ok");
