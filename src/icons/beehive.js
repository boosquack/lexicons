import base from 'kubai-icons/icons/beehive';

export default {
  name: 'beehive',
  base,
  hue: 'sun',
  gesture: 'wobble',
  particles: 'bee',
  soundName: 'busy hive hum',
  sound: (k) => { [165, 196, 233].forEach(function (f, i) { k.T(f, i * 0.05, 0.95, 0.035, { type: 'sawtooth', lp: 700, vib: [17 + i * 5, 9], a: 0.25 }); }); },
};
