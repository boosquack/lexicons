import base from 'kubai-icons/icons/apple';

export default {
  name: 'apple',
  base,
  hue: 'red',
  gesture: 'bounce',
  particles: 'drop',
  soundName: 'crisp bite',
  sound: (k) => { k.N(0, 0.09, 0.2, { f: 2400, q: 0.8 }); k.N(0.07, 0.12, 0.13, { f: 1400, q: 0.8 }); },
};
