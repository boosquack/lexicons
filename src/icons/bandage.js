import base from 'kubai-icons/icons/bandage';

export default {
  name: 'bandage',
  base,
  hue: 'green',
  gesture: 'squash',
  particles: 'heart',
  soundName: 'peel and pat',
  sound: (k) => { k.N(0, 0.24, 0.12, { f: 1200, to: 3200, q: 2, a: 0.05 }); k.T(160, 0.32, 0.14, 0.16, { to: 100 }); },
};
