import base from 'kubai-icons/icons/at-sign';

export default {
  name: 'at-sign',
  base,
  hue: 'blue',
  gesture: 'spin',
  particles: 'ring',
  soundName: 'message pop',
  sound: (k) => { k.drop(520, 0, 0.16); k.chime(1047, 0.11, 0.45, 0.07); },
};
