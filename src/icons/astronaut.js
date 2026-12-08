import base from 'kubai-icons/icons/astronaut';

export default {
  name: 'astronaut',
  base,
  hue: 'cream',
  gesture: 'float',
  particles: 'star',
  soundName: 'weightless radio blips',
  sound: (k) => { k.T(220, 0, 1.2, 0.07, { to: 440, a: 0.4 }); k.T(1175, 0.5, 0.08, 0.05); k.T(988, 0.68, 0.1, 0.05); },
};
