import base from 'kubai-icons/icons/arrow-up-right';
import { arrow } from '../sound-helpers.js';

export default {
  name: 'arrow-up-right',
  base,
  hue: 'sun',
  gesture: 'nudge-up-right',
  particles: 'air',
  soundName: 'rising whoosh, rightward',
  sound: arrow(450, 1500, [0, 0.8]),
};
