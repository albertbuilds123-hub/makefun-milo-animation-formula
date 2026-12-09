// Scene-Locked: The Milo Animation Formula — make.fun entry.
// A studio-ready formula that holds Milo the orange tabby, the rain lantern,
// the look and the sound steady scene after scene. Writes the formula as one
// text to /output/entry.txt and reads it back to confirm it.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "MILO LOCK: orange tabby, white chest and paws, green eyes, small red scarf, tail with dark rings. Same lock in every shot; seed 42; no other cat ever appears. SCENES: 1) Rainy street at dusk — Milo under a shop awning, neon in puddles, rain patter. 2) Alley — Milo follows one floating paper lantern, whiskers lit. 3) Rooftop — lantern glow warms his fur, distant thunder, slow push-in. PROMPT TEMPLATE: [LOCK] + [SCENE] + 'cinematic 3D animation, soft rim light, wet cobblestones, shallow depth of field'. WORKFLOW: lock sheet first, storyboard, 3-second clips at 24fps, sound pass last. TOOLS: image model for keyframes, video model for motion, audio model for rain, paws and lantern hum. SOUND: rain bed throughout; paws on wet stone; lantern hum rises in scene 3. CHECK: every frame shows the scarf, the rings, the green eyes; any drift, re-roll that shot with seed 42 and the same lock sheet.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE, "utf8");
const back = readFileSync(outFile, "utf8");
if (back !== LINE) throw new Error("read-back mismatch");
if (LINE.length < 1 || LINE.length > 1000) {
  throw new Error(`formula is ${LINE.length} chars, gate is 1-1000`);
}
console.log(`wrote ${LINE.length} chars to ${outFile}`);
