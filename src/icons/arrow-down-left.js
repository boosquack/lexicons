import base from 'kubai-icons/icons/arrow-down-left';
import { arrow } from '../sound-helpers.js';

export default {
  name: 'arrow-down-left',
  base,
  hue: 'pink',
  gesture: 'nudge-down-left',
  particles: 'air',
  soundName: 'falling whoosh, leftward',
  sound: arrow(1500, 450, [0, -0.8]),
};
