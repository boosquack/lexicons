import base from 'kubai-icons/icons/aperture';

export default {
  name: 'aperture',
  base,
  hue: 'slate',
  gesture: 'spin',
  particles: 'flash',
  soundName: 'lens turning',
  sound: (k) => { for (var i = 0; i < 5; i++) k.N(i * 0.045, 0.03, 0.13, { f: 3000 - i * 250, q: 4 }); },
};
