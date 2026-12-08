import base from 'kubai-icons/icons/alphabet-blocks';

export default {
  name: 'alphabet-blocks',
  base,
  hue: 'plum',
  gesture: 'bounce',
  particles: 'spark',
  soundName: 'blocks stacking',
  sound: (k) => { k.wood(262, 0, 0.18); k.wood(330, 0.14, 0.16); k.wood(440, 0.28, 0.14); },
};
