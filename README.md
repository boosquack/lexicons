# Lexicons

Soft, puffy icons that move and make a quiet sound. A personal side project.

- 81 icons: 80 restyled from Kubai Icons (abacus to beehive) and 1 original (`singing-bowl`)
- A gesture, particles and a synthesized sound for each one
- Plain JavaScript, a web component, a React component and static SVG files

## Run it

```bash
npm install
npm run site     # then open site/dist/index.html
npm test
```

## Use it in a project

This package is not on npm. Install it from GitHub (a bundler such as Vite is needed):

```bash
npm install github:boosquack/lexicons
```

```js
import { mount } from '@boosquack/lexicons';
import apple from '@boosquack/lexicons/icons/apple';

mount(document.querySelector('#slot'), apple, { size: 64 });
```

Web component:

```js
import '@boosquack/lexicons/element';
```

```html
<lex-icon name="apple" size="64" label="Apple"></lex-icon>
<lex-icon name="bee" sound="off"></lex-icon>
```

React:

```jsx
import { Lexicon } from '@boosquack/lexicons/react';
import bath from '@boosquack/lexicons/icons/bath';

<Lexicon icon={bath} size={64} />
```

Static SVG (no motion or sound): the files in `svg/`.

| Option | Default | Meaning |
| --- | --- | --- |
| `size` | `48` | Width and height in px |
| `trigger` | `'hover'` | `'hover'`, `'click'` or `'none'` |
| `sound` | `true` | Play the icon's sound on click |
| `volume` | `0.6` | 0 to 1 |
| `label` | none | Accessible name. Without it the icon is hidden from screen readers |

Browsers only play sound after a click or tap. Motion is skipped when the system asks for reduced motion.
To make an icon a real control, put it inside a `<button>` and call `activate()` from the button's click.

## Add an icon

See [CONTRIBUTING.md](CONTRIBUTING.md). With a coding agent, point it at [SKILL.md](SKILL.md).

## Not done yet

- Outline, solid, glass and clay styles (only the puffy style exists)
- Vue, Svelte and Swift wrappers (the web component covers web frameworks)

## Credits and license

This project's code is MIT. Most icon shapes, and the way their inner parts move, come from
[Kubai Icons](https://github.com/kubai087/kubai-icons), also MIT. Built with help from Claude.
Keep [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) with any copy, commercial or not.
