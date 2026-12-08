import base from 'kubai-icons/icons/bagel';

export default {
  name: 'bagel',
  base,
  hue: 'orange',
  gesture: 'spin',
  particles: 'chip',
  soundName: 'toasty crunch',
  sound: (k) => { [0, 0.06, 0.11, 0.19].forEach(function (t, i) { k.N(t, 0.05, 0.15 - i * 0.02, { f: 1800 + (i % 2) * 700, q: 1.4 }); }); },
};
