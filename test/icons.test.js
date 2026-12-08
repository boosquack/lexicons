import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { icons } from '../src/index.js';
import { PALETTE } from '../src/palette.js';
import { GESTURE } from '../src/gestures.js';
import { SHAPE } from '../src/particles.js';

const drawn = new Set([...Object.keys(SHAPE), 'ring', 'wave', 'flash', 'scan', 'orbit']);

test('every icon is complete', () => {
  assert.ok(Object.keys(icons).length >= 81);
  for (const [name, icon] of Object.entries(icons)) {
    assert.equal(icon.name, name);
    assert.ok(icon.base || icon.art, `${name}: needs base or art`);
    assert.ok(PALETTE[icon.hue], `${name}: unknown hue ${icon.hue}`);
    assert.ok(GESTURE[icon.gesture], `${name}: unknown gesture ${icon.gesture}`);
    assert.ok(icon.particles === null || drawn.has(icon.particles), `${name}: unknown particles`);
    assert.equal(typeof icon.sound, 'function', `${name}: needs a sound`);
    assert.ok(icon.soundName, `${name}: needs a sound name`);
  }
});

test('every sound runs and stays short', () => {
  for (const icon of Object.values(icons)) {
    let end = 0;
    const note = (at, dur) => { end = Math.max(end, at + dur); };
    icon.sound({
      T: (f, at, dur) => note(at, dur), N: (at, dur) => note(at, dur),
      chime: (f, at, dur) => note(at, dur), soft: (f, at, dur) => note(at, dur),
      wood: (f, at) => note(at, 0.16), drop: (f, at) => note(at, 0.14),
    });
    assert.ok(end > 0 && end <= 2, `${icon.name}: ${end}s`);
  }
});

test('every icon has a built SVG', () => {
  for (const name of Object.keys(icons)) assert.ok(existsSync(new URL(`../svg/${name}.svg`, import.meta.url)), name);
});
