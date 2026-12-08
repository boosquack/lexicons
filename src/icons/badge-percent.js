import base from 'kubai-icons/icons/badge-percent';

export default {
  name: 'badge-percent',
  base,
  hue: 'sun',
  gesture: 'pop',
  particles: 'star',
  soundName: 'discount ding',
  sound: (k) => { k.chime(880, 0, 0.35, 0.1); k.chime(1175, 0.12, 0.7, 0.1); },
};
