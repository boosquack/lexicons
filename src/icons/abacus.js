import base from 'kubai-icons/icons/abacus';

export default {
  name: 'abacus',
  base,
  hue: 'green',
  gesture: 'shake',
  particles: 'spark',
  soundName: 'wooden beads',
  sound: (k) => { [0, 0.07, 0.15, 0.26].forEach(function (t, i) { k.wood(520 + i * 70, t, 0.14); }); },
};
