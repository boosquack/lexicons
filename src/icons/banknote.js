import base from 'kubai-icons/icons/banknote';

export default {
  name: 'banknote',
  base,
  hue: 'green',
  gesture: 'flutter',
  particles: 'coin',
  soundName: 'paper notes riffling',
  sound: (k) => { for (var i = 0; i < 7; i++) k.N(i * 0.055, 0.045, 0.11, { f: 3200, q: 0.9, a: 0.006 }); },
};
