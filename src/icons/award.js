import base from 'kubai-icons/icons/award';

export default {
  name: 'award',
  base,
  hue: 'sun',
  gesture: 'pop',
  particles: 'star',
  soundName: 'little fanfare',
  sound: (k) => { [523, 659, 784].forEach(function (f, i) { k.chime(f, i * 0.1, 0.4, 0.09); }); k.chime(1047, 0.32, 0.9, 0.11); },
};
