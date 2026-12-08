import base from 'kubai-icons/icons/align-left';
import { lines } from '../sound-helpers.js';

export default {
  name: 'align-left',
  base,
  hue: 'slate',
  gesture: 'nudge-left',
  particles: null,
  soundName: 'three taps on the left',
  sound: lines([-0.8, -0.8, -0.8]),
};
