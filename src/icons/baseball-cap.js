import base from 'kubai-icons/icons/baseball-cap';

export default {
  name: 'baseball-cap',
  base,
  hue: 'orange',
  gesture: 'flip',
  particles: null,
  soundName: 'cap tossed on',
  sound: (k) => { k.N(0, 0.24, 0.12, { f: 600, to: 1300, a: 0.07 }); k.T(150, 0.26, 0.12, 0.13, { to: 100 }); },
};
