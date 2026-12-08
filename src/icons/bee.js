import base from 'kubai-icons/icons/bee';

export default {
  name: 'bee',
  base,
  hue: 'sun',
  gesture: 'fly',
  particles: 'spark',
  soundName: 'little buzz',
  sound: (k) => { k.T(210, 0, 0.9, 0.12, { type: 'sawtooth', lp: 1000, vib: [28, 22], a: 0.18, pan: [-0.7, 0.7] }); },
};
