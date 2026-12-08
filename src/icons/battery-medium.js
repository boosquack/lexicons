import base from 'kubai-icons/icons/battery-medium';

export default {
  name: 'battery-medium',
  base,
  hue: 'sun',
  gesture: 'wobble',
  particles: null,
  soundName: 'two steady notes',
  sound: (k) => { k.chime(523, 0, 0.35, 0.1); k.chime(659, 0.14, 0.55, 0.1); },
};
