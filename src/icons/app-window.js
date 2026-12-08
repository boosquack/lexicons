import base from 'kubai-icons/icons/app-window';

export default {
  name: 'app-window',
  base,
  hue: 'blue',
  gesture: 'pop',
  particles: 'spark',
  soundName: 'window opening',
  sound: (k) => { k.T(330, 0, 0.22, 0.12, { to: 660 }); k.wood(880, 0.17, 0.08); },
};
