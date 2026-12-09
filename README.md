# Scene-Locked: The Milo Animation Formula

[![Competition](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![Rank](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/albertbuilds123-hub/makefun-milo-animation-formula/rank.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![Reward](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/albertbuilds123-hub/makefun-milo-animation-formula/reward.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)

An entry for the [Scene-Locked: The Milo Animation Formula](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d) bounty on [make.fun](https://make.fun/r/t6bk768d) — $2, 3 paid places.

`main.ts` (Node 22, standard library only) writes one Milo animation formula to `/output/entry.txt`, in 701 characters:

> LOCK: Milo, small orange tabby, cream belly, green eyes, red scarf, same design and proportions in every scene, soft 3D render. TEMPLATE: '[SCENE], Milo the orange tabby in red scarf, rainy night, warm lantern glow, teal-blue shadows, cinematic 9:16, character lock: orange tabby, cream belly, green eyes, red scarf'. WORKFLOW: 1) character sheet + seed 42, 2) generate per scene, 3) first-frame check vs sheet, 4) upscale + grade. SCENES: S1 rainy street, Milo finds the lantern; S2 lantern lights, rain softens; S3 glow spreads, Milo carries it home. SOUND: rain -18dB throughout, lantern hum 220Hz, gentle piano, no dialogue. TOOLS: Midjourney seed 42, Runway Gen-4, CapCut, DaVinci teal-amber LUT.

It is a formula a studio could hand to a model: the character lock is pasted verbatim into every prompt so Milo cannot drift between shots, the prompt template takes a scene slot, the workflow has a first-frame check against the character sheet, the three scenes run from the first rainy street to the lantern's glow, the sound lock fixes rain level, lantern hum and piano across scenes, and the tool chain names concrete tools, a fixed seed and a teal-amber grade.

Before writing, the program checks the line against the gate (UTF-8 text, 1 to 1000 characters, not only whitespace), and reads the file back to confirm it wrote exactly that line.

## Usage

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
