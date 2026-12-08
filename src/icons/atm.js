import base from 'kubai-icons/icons/atm';

export default {
  name: 'atm',
  base,
  hue: 'cream',
  gesture: 'squash',
  particles: 'coin',
  soundName: 'keypad and cash',
  sound: (k) => { k.T(880, 0, 0.09, 0.07); k.T(988, 0.12, 0.09, 0.07); k.N(0.26, 0.35, 0.1, { f: 3000, q: 1.5, a: 0.04 }); },
};
