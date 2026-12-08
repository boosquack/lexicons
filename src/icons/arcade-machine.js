import base from 'kubai-icons/icons/arcade-machine';

export default {
  name: 'arcade-machine',
  base,
  hue: 'red',
  gesture: 'shake',
  particles: 'star',
  soundName: 'coin and start-up',
  sound: (k) => { [523, 659, 784, 1047].forEach(function (f, i) { k.T(f, i * 0.08, 0.14, 0.05, { type: 'square', lp: 2200 }); }); },
};
