import base from 'kubai-icons/icons/air-conditioner';

export default {
  name: 'air-conditioner',
  base,
  hue: 'teal',
  gesture: 'nudge-down',
  particles: 'air',
  soundName: 'cool breeze',
  sound: (k) => { k.N(0, 1.1, 0.13, { type: 'lowpass', f: 700, to: 1800, a: 0.35 }); },
};
