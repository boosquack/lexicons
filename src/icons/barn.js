import base from 'kubai-icons/icons/barn';

export default {
  name: 'barn',
  base,
  hue: 'red',
  gesture: 'squash',
  particles: 'chip',
  soundName: 'creaky door',
  sound: (k) => { k.T(140, 0, 0.5, 0.07, { type: 'sawtooth', to: 230, lp: 900, vib: [23, 18], a: 0.08 }); k.wood(160, 0.55, 0.18); },
};
