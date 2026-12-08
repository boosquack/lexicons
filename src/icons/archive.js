import base from 'kubai-icons/icons/archive';

export default {
  name: 'archive',
  base,
  hue: 'orange',
  gesture: 'squash',
  particles: null,
  soundName: 'box lid closing',
  sound: (k) => { k.N(0, 0.16, 0.14, { f: 600, to: 300 }); k.T(130, 0.1, 0.22, 0.2, { to: 70 }); },
};
