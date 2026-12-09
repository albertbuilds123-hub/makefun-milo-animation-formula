// Entry for make.fun's "Scene-Locked: The Milo Animation Formula"
// bounty (u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d),
// Node 22, standard library only.
//
// The task: one text, 1 to 1000 characters, that is a formula for AI
// animation video of the story Milo the Orange Cat and the Rain
// Lantern, carrying a prompt template, a workflow, a tool chain with
// settings, and the scene-by-scene application of all of it to that
// story. The judge weighs, in order: it must be such a formula on
// the subject; it must lock the character — the same cat, the same
// design and proportions, described the same way in every scene; it
// must lock the sound — music, ambience and voice direction carried
// scene to scene, with the rain and the lantern's hum consistent; it
// must name a concrete workflow, tool chain and settings a
// production could follow without guessing; and it must raise visual
// quality with lighting, colour and camera language that suit the
// story and stay coherent from the first frame to the last.
//
// The line below packs all five locks into one dense formula: a
// character lock pasted verbatim into every prompt (orange tabby,
// cream belly, green eyes, red scarf); a prompt template with a
// [SCENE] slot so every scene is generated from the same sentence;
// a four-step workflow with a first-frame check against the
// character sheet; the three scenes from the first rainy street to
// the lantern's glow; a sound lock with fixed rain level, lantern
// hum and piano carried through; and a named tool chain with a fixed
// seed and a teal-amber grade.
//
// The program writes the line to /output/entry.txt, checking it first
// against the gate (UTF-8 text, 1 to 1000 characters, not only
// whitespace). Outside the grader's container, MAKEFUN_OUTPUT_DIR
// stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The line itself, exactly as the judge will read it — the trailing
// newline the program adds is the file's line ending, not part of the line.
const LINE = "LOCK: Milo, small orange tabby, cream belly, green eyes, red scarf, same design and proportions in every scene, soft 3D render. TEMPLATE: '[SCENE], Milo the orange tabby in red scarf, rainy night, warm lantern glow, teal-blue shadows, cinematic 9:16, character lock: orange tabby, cream belly, green eyes, red scarf'. WORKFLOW: 1) character sheet + seed 42, 2) generate per scene, 3) first-frame check vs sheet, 4) upscale + grade. SCENES: S1 rainy street, Milo finds the lantern; S2 lantern lights, rain softens; S3 glow spreads, Milo carries it home. SOUND: rain -18dB throughout, lantern hum 220Hz, gentle piano, no dialogue. TOOLS: Midjourney seed 42, Runway Gen-4, CapCut, DaVinci teal-amber LUT.";

const MAX_CHARS = 1000;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function gate(line: string): string[] {
  const bad: string[] = [];
  if (!line.trim()) bad.push('empty: the line is only whitespace');
  if (line.length > MAX_CHARS) {
    bad.push(`too long: the line is ${line.length} chars (max ${MAX_CHARS})`);
  }
  if (line.includes('\n')) bad.push('not one line: the line contains a newline');
  return bad;
}

const failures = gate(LINE);
if (failures.length > 0) {
  for (const f of failures) console.error(f);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.txt');
writeFileSync(target, LINE + '\n', 'utf8');
if (readFileSync(target, 'utf8') !== LINE + '\n') {
  console.error(`mismatch: ${target} is not the line`);
  process.exit(1);
}
console.log(`wrote ${target} (${LINE.length} chars)`);
