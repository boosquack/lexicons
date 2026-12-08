import base from 'kubai-icons/icons/battery-full';

export default {
  name: 'battery-full',
  base,
  hue: 'green',
  gesture: 'pop',
  particles: 'star',
  soundName: 'full: three rising',
  sound: (k) => { k.chime(523, 0, 0.3, 0.09); k.chime(659, 0.1, 0.3, 0.09); k.chime(988, 0.2, 0.8, 0.1); },
};
