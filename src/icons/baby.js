import base from 'kubai-icons/icons/baby';

export default {
  name: 'baby',
  base,
  hue: 'pink',
  gesture: 'rock',
  particles: 'heart',
  soundName: 'tiny coo',
  sound: (k) => { k.T(520, 0, 0.3, 0.1, { to: 700, vib: [6, 9], a: 0.06 }); k.T(700, 0.3, 0.45, 0.09, { to: 560, vib: [6, 9], a: 0.05 }); },
};
