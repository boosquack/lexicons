import base from 'kubai-icons/icons/audio-lines';

export default {
  name: 'audio-lines',
  base,
  hue: 'pink',
  gesture: 'pulse',
  particles: 'wave',
  soundName: 'humming voice',
  sound: (k) => { [220, 294, 262].forEach(function (f, i) { k.soft(f, i * 0.2, 0.3, 0.13); }); },
};
