---
name: stillness-icon
description: Add or revise an icon in the Stillness Icons repo, with its shape, color, motion and quiet sound. Use when asked for a new Stillness icon or to change one.
---

# Drawing a Stillness icon

Read `CONTRIBUTING.md`, then two files in `src/icons/`: `singing-bowl.js` and one close to what you are making.

## Shape
- Pick one object a person can name at a glance. Draw it with few, large, rounded pieces.
- Canvas is `2 -1 27 27`, centred on (15.5, 12.5). Leave a little air on every side.
- Draw back to front: `{body}` for the main mass, `{front}` for a piece that sits on it,
  `#fff` for what is inside or on top, `{detail}` for small marks.
- No outlines and no faces. The soft rim shading is added for you to `{body}`, `{front}` and `#fff` fills.
- Draw your own shapes. Do not trace another icon set.

## Motion
- Choose the gesture the real object would make: a bowl wobbles, a ball bounces, a bee flies.
- Particles are optional. Use them only when the object would give something off.

## Sound
- Describe it in `soundName` first, then build it with the kit.
- Quiet and short: under 1 second for most, 2 at most. Start gently (no clicks).
- Levels above 0.2 for a tone are too loud next to the others.

## Check
Run `npm run site` and `npm test`. Look at the icon at 72px and 24px. If you cannot hear it,
say so and ask the person to listen.
