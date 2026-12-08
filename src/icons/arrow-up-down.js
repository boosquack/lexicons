import base from 'kubai-icons/icons/arrow-up-down';

export default {
  name: 'arrow-up-down',
  base,
  hue: 'blue',
  gesture: 'nudge-up',
  particles: null,
  soundName: 'up then down',
  sound: (k) => { k.T(392, 0, 0.24, 0.1, { to: 587 }); k.T(587, 0.22, 0.28, 0.09, { to: 392 }); },
};
