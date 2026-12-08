import base from 'kubai-icons/icons/album';

export default {
  name: 'album',
  base,
  hue: 'pink',
  gesture: 'spin',
  particles: 'note',
  soundName: 'three music-box notes',
  sound: (k) => { [523, 659, 784].forEach(function (f, i) { k.chime(f, i * 0.16, 0.7, 0.1); }); },
};
