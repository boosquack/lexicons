import base from 'kubai-icons/icons/ambulance';

export default {
  name: 'ambulance',
  base,
  hue: 'red',
  gesture: 'drive',
  particles: 'wave',
  soundName: 'distant soft siren',
  sound: (k) => { [660, 495, 660, 495].forEach(function (f, i) { k.T(f, i * 0.24, 0.26, 0.07, { type: 'triangle', lp: 1500, a: 0.05 }); }); },
};
