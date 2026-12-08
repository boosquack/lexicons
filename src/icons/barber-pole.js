import base from 'kubai-icons/icons/barber-pole';

export default {
  name: 'barber-pole',
  base,
  hue: 'pink',
  gesture: 'wobble',
  particles: 'spark',
  soundName: 'scissor snips',
  sound: (k) => { [0, 0.18].forEach(function (t) { k.N(t, 0.03, 0.14, { f: 3600, q: 4 }); k.N(t + 0.06, 0.03, 0.17, { f: 2900, q: 4 }); }); },
};
