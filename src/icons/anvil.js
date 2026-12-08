import base from 'kubai-icons/icons/anvil';

export default {
  name: 'anvil',
  base,
  hue: 'red',
  gesture: 'slam',
  particles: 'spark',
  soundName: 'muted hammer strike',
  sound: (k) => { k.N(0, 0.04, 0.14, { f: 2200 }); k.chime(420, 0, 0.9, 0.14); k.T(633, 0, 0.5, 0.05); },
};
