import base from 'kubai-icons/icons/align-right';
import { lines } from '../sound-helpers.js';

export default {
  name: 'align-right',
  base,
  hue: 'slate',
  gesture: 'nudge-right',
  particles: null,
  soundName: 'three taps on the right',
  sound: lines([0.8, 0.8, 0.8]),
};
