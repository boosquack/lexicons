import base from 'kubai-icons/icons/basket';

export default {
  name: 'basket',
  base,
  hue: 'red',
  gesture: 'swing',
  particles: 'spark',
  soundName: 'wicker rustle',
  sound: (k) => { [0, 0.09, 0.17, 0.28].forEach(function (t) { k.N(t, 0.07, 0.12, { f: 1100, q: 2 }); }); k.wood(240, 0.3, 0.1); },
};
