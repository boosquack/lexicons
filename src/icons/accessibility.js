import base from 'kubai-icons/icons/accessibility';

export default {
  name: 'accessibility',
  base,
  hue: 'blue',
  gesture: 'pop',
  particles: 'ring',
  soundName: 'welcoming two notes',
  sound: (k) => { k.chime(392, 0, 0.6, 0.12); k.chime(587, 0.14, 0.8, 0.12); },
};
