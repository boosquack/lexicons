import base from 'kubai-icons/icons/banana';

export default {
  name: 'banana',
  base,
  hue: 'sun',
  gesture: 'rock',
  particles: 'spark',
  soundName: 'slippery slide',
  sound: (k) => { k.T(700, 0, 0.4, 0.1, { to: 220 }); k.drop(180, 0.4, 0.12); },
};
