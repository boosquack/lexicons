import { animate } from 'kubai-icons/runtime';
import { render } from './puffy.js';
import { GESTURE } from './gestures.js';
import { particles } from './particles.js';
import { play } from './sound.js';
import { PALETTE } from './palette.js';

let count = 0;
let styled = false;

function addStyles() {
  if (styled) return;
  styled = true;
  const s = document.createElement('style');
  s.textContent = '.stillness{position:relative;display:inline-block;line-height:0}.stillness>svg{width:100%;height:100%;overflow:visible}' +
    '.stillness .fx{position:absolute;left:50%;top:50%;pointer-events:none;z-index:3;display:block;box-sizing:border-box}.stillness .fx svg{width:100%;height:100%;display:block}';
  document.head.appendChild(s);
}

/**
 * Put a living icon inside `target`.
 * trigger: 'hover' (move on hover, sound on click), 'click', or 'none'.
 */
export function mount(target, icon, { size = 48, trigger = 'hover', sound = true, volume = 0.6, label } = {}) {
  addStyles();
  const host = document.createElement('span');
  host.className = 'stillness';
  host.style.width = host.style.height = typeof size === 'number' ? `${size}px` : size;
  if (label) { host.setAttribute('role', 'img'); host.setAttribute('aria-label', label); }
  else host.setAttribute('aria-hidden', 'true');

  const svg = render(icon, `st${++count}`);
  host.appendChild(svg);
  target.appendChild(host);

  const parts = icon.base ? animate(svg, icon.base) : null;
  const colour = icon.hue === 'cream' ? PALETTE.cream[2] : PALETTE[icon.hue][0];
  let timer;

  function move({ burst = false } = {}) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const [frames, duration, origin = '50% 50%'] = GESTURE[icon.gesture];
    clearTimeout(timer);
    svg.getAnimations().forEach((a) => a.cancel());
    svg.style.transformOrigin = origin;
    svg.animate(frames, { duration, easing: 'cubic-bezier(.34,.06,.3,1)' });
    if (parts && icon.base.tap) {
      parts.state({ active: true });
      timer = setTimeout(() => parts.state({ active: false }), 900);
    } else if (parts) {
      parts.hover(false, true);
      parts.hover(true);
      timer = setTimeout(() => parts.hover(false), 800);
    }
    if (burst) {
      host.querySelectorAll('.fx').forEach((n) => n.remove());
      particles(host, icon.particles, colour);
    }
  }

  function activate() {
    if (sound) play(icon, { volume });
    move({ burst: true });
  }

  const enter = (e) => { if (e.pointerType === 'mouse') move(); };
  if (trigger === 'hover') host.addEventListener('pointerenter', enter);
  if (trigger !== 'none') host.addEventListener('click', activate);

  return {
    element: host,
    move,
    activate,
    destroy() { clearTimeout(timer); parts?.destroy(); host.remove(); },
  };
}
