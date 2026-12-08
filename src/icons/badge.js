import base from 'kubai-icons/icons/badge';

export default {
  name: 'badge',
  base,
  hue: 'plum',
  gesture: 'flip',
  particles: 'spark',
  soundName: 'single clear chime',
  sound: (k) => { k.chime(740, 0, 0.8, 0.13); },
};
