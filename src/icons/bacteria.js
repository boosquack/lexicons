import base from 'kubai-icons/icons/bacteria';

export default {
  name: 'bacteria',
  base,
  hue: 'green',
  gesture: 'wobble',
  particles: 'bubble',
  soundName: 'wiggly bubbles',
  sound: (k) => { [0, 0.09, 0.2, 0.27, 0.4].forEach(function (t, i) { k.drop(260 + (i % 3) * 110, t, 0.09); }); },
};
