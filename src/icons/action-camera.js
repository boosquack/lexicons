import base from 'kubai-icons/icons/action-camera';

export default {
  name: 'action-camera',
  base,
  hue: 'slate',
  gesture: 'pop',
  particles: 'flash',
  soundName: 'camera shutter',
  sound: (k) => { k.N(0, 0.05, 0.22, { f: 2600, q: 2 }); k.N(0.09, 0.07, 0.16, { f: 1500, q: 2 }); },
};
