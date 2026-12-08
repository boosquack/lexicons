# Adding an icon

1. Create `src/icons/<name>.js`. Copy `singing-bowl.js` as a starting point.
2. Fill in every field:

| Field | What it is |
| --- | --- |
| `name` | Same as the file name |
| `art` | Your SVG shapes, using `{body}`, `{front}`, `{detail}` and `#fff` |
| `hue` | A key of `PALETTE` in `src/palette.js` |
| `gesture` | A key of `GESTURE` in `src/gestures.js` |
| `particles` | A kind in `src/particles.js`, or `null` |
| `soundName` | A few words describing the sound |
| `sound` | `(k) => { ... }` using the kit in `src/sound.js` |

3. Run `npm run site` and `npm test`.
4. Open the gallery. Check the icon at 72px and again at 24px, and listen to it several times.

## Sound kit

`k.T(freq, start, length, level, options)` tone, `k.N(start, length, level, options)` filtered noise,
`k.chime`, `k.wood`, `k.drop`, `k.soft`. Times are in seconds.
