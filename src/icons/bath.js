import base from 'kubai-icons/icons/bath';

export default {
  name: 'bath',
  base,
  hue: 'teal',
  gesture: 'rock',
  particles: 'bubble',
  soundName: 'water and bubbles',
  sound: (k) => { k.N(0, 0.9, 0.09, { f: 1000, to: 600, q: 0.7, a: 0.15 }); [0.12, 0.27, 0.4, 0.58, 0.7].forEach(function (t, i) { k.drop(330 + (i % 3) * 120, t, 0.08); }); },
};
