import base from 'kubai-icons/icons/bed-double';

export default {
  name: 'bed-double',
  base,
  hue: 'plum',
  gesture: 'squash',
  particles: 'zzz',
  soundName: 'sleepy two-note lull',
  sound: (k) => { k.soft(294, 0, 0.55, 0.14); k.soft(220, 0.38, 0.85, 0.14); },
};
