import base from 'kubai-icons/icons/baby-bottle';

export default {
  name: 'baby-bottle',
  base,
  hue: 'pink',
  gesture: 'rock',
  particles: 'drop',
  soundName: 'milk glugs',
  sound: (k) => { [0, 0.2, 0.42].forEach(function (t, i) { k.T(240 - i * 20, t, 0.16, 0.15, { to: 420 - i * 30 }); }); },
};
