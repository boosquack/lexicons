import base from 'kubai-icons/icons/arrow-right';
import { arrow } from '../sound-helpers.js';

export default {
  name: 'arrow-right',
  base,
  hue: 'green',
  gesture: 'nudge-right',
  particles: 'air',
  soundName: 'whoosh to the right',
  sound: arrow(800, 1100, [-0.6, 0.9]),
};
