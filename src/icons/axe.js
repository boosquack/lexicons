import base from 'kubai-icons/icons/axe';

export default {
  name: 'axe',
  base,
  hue: 'red',
  gesture: 'chop',
  particles: 'chip',
  soundName: 'wood chop',
  sound: (k) => { k.N(0, 0.2, 0.11, { f: 700, to: 1600, q: 3, a: 0.12 }); k.T(190, 0.2, 0.18, 0.24, { to: 90, a: 0.004 }); k.N(0.2, 0.08, 0.14, { f: 900 }); },
};
