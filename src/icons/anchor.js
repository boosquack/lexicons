import base from 'kubai-icons/icons/anchor';

export default {
  name: 'anchor',
  base,
  hue: 'teal',
  gesture: 'swing',
  particles: 'bubble',
  soundName: 'sinking into water',
  sound: (k) => { k.T(330, 0, 0.5, 0.12, { to: 110 }); [0.2, 0.34, 0.5, 0.62].forEach(function (t, i) { k.drop(300 + i * 60, t, 0.07); }); },
};
