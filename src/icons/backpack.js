import base from 'kubai-icons/icons/backpack';

export default {
  name: 'backpack',
  base,
  hue: 'plum',
  gesture: 'bounce',
  particles: null,
  soundName: 'zipper',
  sound: (k) => { for (var i = 0; i < 12; i++) k.N(i * 0.028, 0.02, 0.1, { f: 1400 + i * 160, q: 5, a: 0.003 }); k.T(120, 0.38, 0.14, 0.12, { to: 80 }); },
};
