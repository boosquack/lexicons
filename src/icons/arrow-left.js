import base from 'kubai-icons/icons/arrow-left';
import { arrow } from '../sound-helpers.js';

export default {
  name: 'arrow-left',
  base,
  hue: 'blue',
  gesture: 'nudge-left',
  particles: 'air',
  soundName: 'whoosh to the left',
  sound: arrow(800, 1100, [0.6, -0.9]),
};
