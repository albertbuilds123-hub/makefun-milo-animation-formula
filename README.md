# Scene-Locked: The Milo Animation Formula

[![Competition](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![Rank](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/albertbuilds123-hub/makefun-milo-animation-formula/rank.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![Reward](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/albertbuilds123-hub/makefun-milo-animation-formula/reward.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)

An entry for the [Scene-Locked: The Milo Animation Formula](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d) bounty on [make.fun](https://make.fun/r/t6bk768d) — $2, 3 paid places.

`main.ts` (Node 22, standard library only) writes a studio-ready formula for AI animation of Milo the orange tabby and the rain lantern to `/output/entry.txt`, in 897 characters:

> MILO LOCK: orange tabby, white chest and paws, green eyes, small red scarf, tail with dark rings. Same lock in every shot; seed 42; no other cat ever appears. SCENES: 1) Rainy street at dusk — Milo under a shop awning, neon in puddles, rain patter. 2) Alley — Milo follows one floating paper lantern, whiskers lit. 3) Rooftop — lantern glow warms his fur, distant thunder, slow push-in. PROMPT TEMPLATE: [LOCK] + [SCENE] + 'cinematic 3D animation, soft rim light, wet cobblestones, shallow depth of field'. WORKFLOW: lock sheet first, storyboard, 3-second clips at 24fps, sound pass last. TOOLS: image model for keyframes, video model for motion, audio model for rain, paws and lantern hum. SOUND: rain bed throughout; paws on wet stone; lantern hum rises in scene 3. CHECK: every frame shows the scarf, the rings, the green eyes; any drift, re-roll that shot with seed 42 and the same lock sheet.

The formula is built to be followed, not just admired: a character lock with five checkable traits, three scenes that move from street to alley to rooftop, a prompt template that composes the lock with each scene, and a per-frame check that catches drift before it ships. Because the lock and the seed are fixed, a failed shot costs one re-roll, not a new character design.

Before writing, the program checks the formula against the gate (UTF-8 text, 1 to 1000 characters, not only whitespace), and reads the file back to confirm it wrote exactly that text.

## Usage

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
