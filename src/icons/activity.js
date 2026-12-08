import base from 'kubai-icons/icons/activity';

export default {
  name: 'activity',
  base,
  hue: 'green',
  gesture: 'heartbeat',
  particles: 'ring',
  soundName: 'soft heartbeat',
  sound: (k) => { k.T(90, 0, 0.2, 0.24, { to: 55 }); k.T(80, 0.22, 0.24, 0.18, { to: 50 }); k.T(880, 0.5, 0.2, 0.05); },
};
