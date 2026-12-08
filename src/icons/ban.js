import base from 'kubai-icons/icons/ban';

export default {
  name: 'ban',
  base,
  hue: 'red',
  gesture: 'shake',
  particles: 'ring',
  soundName: 'low gentle no',
  sound: (k) => { k.soft(220, 0, 0.18, 0.18); k.soft(175, 0.19, 0.32, 0.18); },
};
