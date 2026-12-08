import base from 'kubai-icons/icons/baseball';

export default {
  name: 'baseball',
  base,
  hue: 'cream',
  gesture: 'arc',
  particles: 'spark',
  soundName: 'bat crack',
  sound: (k) => { k.N(0, 0.035, 0.2, { f: 1900, q: 2 }); k.wood(310, 0, 0.2); k.N(0.05, 0.4, 0.07, { f: 800, to: 2000, q: 3, a: 0.1 }); },
};
