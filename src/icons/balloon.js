import base from 'kubai-icons/icons/balloon';

export default {
  name: 'balloon',
  base,
  hue: 'pink',
  gesture: 'float',
  particles: 'spark',
  soundName: 'airy squeak, drifting up',
  sound: (k) => { k.T(500, 0, 0.18, 0.08, { to: 780, vib: [30, 20] }); k.T(330, 0.14, 0.7, 0.09, { to: 660, a: 0.2 }); },
};
