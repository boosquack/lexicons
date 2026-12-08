import base from 'kubai-icons/icons/appearance';

export default {
  name: 'appearance',
  base,
  hue: 'plum',
  gesture: 'flip',
  particles: 'spark',
  soundName: 'light turning to dark',
  sound: (k) => { k.chime(784, 0, 0.5, 0.09); k.chime(392, 0.22, 0.7, 0.11); },
};
