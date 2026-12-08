import base from 'kubai-icons/icons/battery-charging';

export default {
  name: 'battery-charging',
  base,
  hue: 'teal',
  gesture: 'pulse',
  particles: 'spark',
  soundName: 'rising charge',
  sound: (k) => { k.T(262, 0, 0.75, 0.1, { to: 784, a: 0.2 }); k.chime(1047, 0.66, 0.5, 0.07); },
};
