import base from 'kubai-icons/icons/battery-low';

export default {
  name: 'battery-low',
  base,
  hue: 'red',
  gesture: 'shake',
  particles: null,
  soundName: 'two soft warnings',
  sound: (k) => { k.soft(330, 0, 0.2, 0.17); k.soft(294, 0.26, 0.26, 0.16); },
};
