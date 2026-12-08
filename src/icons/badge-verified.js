import base from 'kubai-icons/icons/badge-verified';

export default {
  name: 'badge-verified',
  base,
  hue: 'blue',
  gesture: 'pop',
  particles: 'ring',
  soundName: 'confirmed chime',
  sound: (k) => { k.chime(587, 0, 0.4, 0.11); k.chime(880, 0.13, 0.9, 0.12); },
};
