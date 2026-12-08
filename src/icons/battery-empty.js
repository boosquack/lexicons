import base from 'kubai-icons/icons/battery-empty';

export default {
  name: 'battery-empty',
  base,
  hue: 'cream',
  gesture: 'droop',
  particles: null,
  soundName: 'power fading out',
  sound: (k) => { k.T(330, 0, 0.8, 0.11, { to: 98, a: 0.04 }); },
};
