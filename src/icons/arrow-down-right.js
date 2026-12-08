import base from 'kubai-icons/icons/arrow-down-right';
import { arrow } from '../sound-helpers.js';

export default {
  name: 'arrow-down-right',
  base,
  hue: 'teal',
  gesture: 'nudge-down-right',
  particles: 'air',
  soundName: 'falling whoosh, rightward',
  sound: arrow(1500, 450, [0, 0.8]),
};
