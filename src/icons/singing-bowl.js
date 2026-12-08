// Original to this project: no `base`, the artwork lives in `art`.
// Colour tokens: {body} {front} {detail}, plus #fff. Canvas centre is (15.5, 12.5).
export default {
  name: 'singing-bowl',
  hue: 'sun',
  art: [
    '<ellipse cx="15.5" cy="21.2" rx="9.5" ry="2.8" fill="{detail}"/>',
    '<path d="M4 11.5H27C27 17.6 22 21.6 15.5 21.6C9 21.6 4 17.6 4 11.5Z" fill="{body}"/>',
    '<ellipse cx="15.5" cy="11.5" rx="11.5" ry="3.2" fill="{front}"/>',
    '<ellipse cx="15.5" cy="11.7" rx="8.8" ry="1.9" fill="{detail}"/>',
    '<path d="M19.5 7.5L26 2.5" stroke="{detail}" stroke-width="2.4" stroke-linecap="round"/>',
    '<circle cx="19.5" cy="7.5" r="2.2" fill="#fff"/>',
  ].join(''),
  gesture: 'wobble',
  particles: 'wave',
  soundName: 'long bowl chime',
  sound: (k) => { k.chime(294, 0, 1.8, 0.14); k.T(295.2, 0, 1.6, 0.06); },
};
