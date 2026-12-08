import base from 'kubai-icons/icons/bed';

export default {
  name: 'bed',
  base,
  hue: 'blue',
  gesture: 'squash',
  particles: 'zzz',
  soundName: 'slow breath',
  sound: (k) => { k.N(0, 0.65, 0.09, { type: 'lowpass', f: 300, to: 900, a: 0.4 }); k.N(0.6, 0.7, 0.07, { type: 'lowpass', f: 900, to: 250, a: 0.12 }); },
};
