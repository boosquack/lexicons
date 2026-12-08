import base from 'kubai-icons/icons/angry';

export default {
  name: 'angry',
  base,
  hue: 'orange',
  gesture: 'shake',
  particles: 'steam',
  soundName: 'small grumble',
  sound: (k) => { k.T(150, 0, 0.55, 0.12, { type: 'sawtooth', to: 105, lp: 600, vib: [18, 12], a: 0.06 }); },
};
