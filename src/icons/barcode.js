import base from 'kubai-icons/icons/barcode';

export default {
  name: 'barcode',
  base,
  hue: 'slate',
  gesture: 'pop',
  particles: 'scan',
  soundName: 'sweep then beep',
  sound: (k) => { k.N(0, 0.28, 0.08, { f: 900, to: 2800, q: 6, a: 0.1 }); k.T(1175, 0.3, 0.14, 0.08); },
};
