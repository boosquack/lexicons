import base from 'kubai-icons/icons/accordion';

export default {
  name: 'accordion',
  base,
  hue: 'pink',
  gesture: 'squeeze',
  particles: 'note',
  soundName: 'little squeezebox chord',
  sound: (k) => { [262, 330, 392].forEach(function (f) { k.T(f, 0, 0.8, 0.045, { type: 'sawtooth', lp: 1100, a: 0.18, vib: [5, 2] }); }); },
};
