import base from 'kubai-icons/icons/basketball';

export default {
  name: 'basketball',
  base,
  hue: 'orange',
  gesture: 'bounce',
  particles: null,
  soundName: 'two court bounces',
  sound: (k) => { k.T(150, 0, 0.2, 0.25, { to: 75, a: 0.004 }); k.T(160, 0.36, 0.18, 0.18, { to: 85, a: 0.004 }); k.N(0, 0.04, 0.09, { f: 800 }); k.N(0.36, 0.03, 0.07, { f: 800 }); },
};
