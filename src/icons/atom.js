import base from 'kubai-icons/icons/atom';

export default {
  name: 'atom',
  base,
  hue: 'teal',
  gesture: 'spin',
  particles: 'orbit',
  soundName: 'shimmering orbit',
  sound: (k) => { [659, 988, 1319].forEach(function (f, i) { k.T(f, i * 0.07, 0.8, 0.045, { vib: [7 + i * 2, 8], a: 0.08 }); }); },
};
