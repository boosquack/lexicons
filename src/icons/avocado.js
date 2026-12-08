import base from 'kubai-icons/icons/avocado';

export default {
  name: 'avocado',
  base,
  hue: 'green',
  lastShapeColour: '#a8651f',
  gesture: 'wobble',
  particles: 'spark',
  soundName: 'soft squish',
  sound: (k) => { k.T(260, 0, 0.22, 0.17, { to: 130 }); k.N(0, 0.14, 0.09, { type: 'lowpass', f: 900 }); k.drop(200, 0.2, 0.08); },
};
