import base from 'kubai-icons/icons/barcode-scanner';

export default {
  name: 'barcode-scanner',
  base,
  hue: 'blue',
  gesture: 'nudge-left',
  particles: 'flash',
  soundName: 'scanner beep',
  sound: (k) => { k.T(1318, 0, 0.16, 0.09, { a: 0.008 }); },
};
