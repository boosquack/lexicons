import base from 'kubai-icons/icons/air-purifier';

export default {
  name: 'air-purifier',
  base,
  hue: 'blue',
  gesture: 'wobble',
  particles: 'air',
  soundName: 'quiet hum and air',
  sound: (k) => { k.T(196, 0, 1, 0.06, { a: 0.3 }); k.N(0, 1, 0.08, { f: 900, a: 0.35 }); },
};
