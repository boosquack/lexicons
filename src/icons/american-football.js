import base from 'kubai-icons/icons/american-football';

export default {
  name: 'american-football',
  base,
  hue: 'orange',
  gesture: 'spin',
  particles: 'air',
  soundName: 'spiral throw',
  sound: (k) => { k.N(0, 0.5, 0.17, { f: 500, to: 1700, q: 3, a: 0.2 }); k.T(150, 0.5, 0.12, 0.14, { to: 90 }); },
};
