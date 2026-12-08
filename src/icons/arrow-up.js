import base from 'kubai-icons/icons/arrow-up';
import { arrow } from '../sound-helpers.js';

export default {
  name: 'arrow-up',
  base,
  hue: 'sun',
  gesture: 'nudge-up',
  particles: 'air',
  soundName: 'rising whoosh',
  sound: arrow(400, 1500, [0, 0]),
};
