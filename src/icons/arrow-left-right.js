import base from 'kubai-icons/icons/arrow-left-right';
import { arrow } from '../sound-helpers.js';

export default {
  name: 'arrow-left-right',
  base,
  hue: 'teal',
  gesture: 'nudge-right',
  particles: null,
  soundName: 'there and back',
  sound: (k) => { arrow(600, 1200, [-0.8, 0.8])(k); },
};
