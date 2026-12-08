import base from 'kubai-icons/icons/badminton';

export default {
  name: 'badminton',
  base,
  hue: 'cream',
  gesture: 'arc',
  particles: 'air',
  soundName: 'racket tick and flight',
  sound: (k) => { k.wood(900, 0, 0.12); k.N(0.04, 0.45, 0.11, { f: 2400, to: 900, q: 3, a: 0.08 }); },
};
