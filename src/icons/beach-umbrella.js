import base from 'kubai-icons/icons/beach-umbrella';

export default {
  name: 'beach-umbrella',
  base,
  hue: 'plum',
  gesture: 'spin-slow',
  particles: 'spark',
  soundName: 'small wave on sand',
  sound: (k) => { k.N(0, 1.3, 0.13, { type: 'lowpass', f: 400, to: 1500, a: 0.55 }); },
};
