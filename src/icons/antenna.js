import base from 'kubai-icons/icons/antenna';

export default {
  name: 'antenna',
  base,
  hue: 'slate',
  gesture: 'wobble',
  particles: 'wave',
  soundName: 'signal tuning in',
  sound: (k) => { k.T(300, 0, 0.5, 0.06, { to: 900, vib: [11, 40] }); k.chime(880, 0.45, 0.5, 0.08); },
};
