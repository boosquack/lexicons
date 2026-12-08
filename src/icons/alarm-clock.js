import base from 'kubai-icons/icons/alarm-clock';

export default {
  name: 'alarm-clock',
  base,
  hue: 'plum',
  gesture: 'ring',
  particles: 'wave',
  soundName: 'gentle alarm bell',
  sound: (k) => { for (var i = 0; i < 7; i++) k.chime(i % 2 ? 784 : 740, i * 0.085, 0.3, 0.07); },
};
