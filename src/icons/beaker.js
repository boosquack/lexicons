import base from 'kubai-icons/icons/beaker';

export default {
  name: 'beaker',
  base,
  hue: 'teal',
  gesture: 'rock',
  particles: 'bubble',
  soundName: 'fizzing glass',
  sound: (k) => { k.N(0, 0.8, 0.05, { f: 3500, q: 1, a: 0.1 }); [0.05, 0.18, 0.28, 0.42, 0.55].forEach(function (t, i) { k.drop(420 + i * 55, t, 0.07); }); },
};
