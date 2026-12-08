import base from 'kubai-icons/icons/battery-backup';

export default {
  name: 'battery-backup',
  base,
  hue: 'slate',
  gesture: 'pop',
  particles: 'ring',
  soundName: 'power switching over',
  sound: (k) => { k.wood(200, 0, 0.16); k.T(220, 0.1, 0.6, 0.09, { to: 440, a: 0.15 }); },
};
