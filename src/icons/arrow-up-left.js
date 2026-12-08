import base from 'kubai-icons/icons/arrow-up-left';
import { arrow } from '../sound-helpers.js';

export default {
  name: 'arrow-up-left',
  base,
  hue: 'plum',
  gesture: 'nudge-up-left',
  particles: 'air',
  soundName: 'rising whoosh, leftward',
  sound: arrow(450, 1500, [0, -0.8]),
};
