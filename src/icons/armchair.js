import base from 'kubai-icons/icons/armchair';

export default {
  name: 'armchair',
  base,
  hue: 'orange',
  gesture: 'squash',
  particles: 'air',
  soundName: 'cushion sigh',
  sound: (k) => { k.N(0, 0.6, 0.17, { type: 'lowpass', f: 900, to: 200, a: 0.09 }); k.T(110, 0, 0.3, 0.1, { to: 70, a: 0.04 }); },
};
