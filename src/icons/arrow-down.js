import base from 'kubai-icons/icons/arrow-down';
import { arrow } from '../sound-helpers.js';

export default {
  name: 'arrow-down',
  base,
  hue: 'pink',
  gesture: 'nudge-down',
  particles: 'air',
  soundName: 'falling whoosh',
  sound: arrow(1500, 400, [0, 0]),
};
