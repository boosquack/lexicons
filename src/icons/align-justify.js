import base from 'kubai-icons/icons/align-justify';
import { lines } from '../sound-helpers.js';

export default {
  name: 'align-justify',
  base,
  hue: 'slate',
  gesture: 'squeeze',
  particles: null,
  soundName: 'three wide taps',
  sound: lines([-0.6, 0.6, 0]),
};
