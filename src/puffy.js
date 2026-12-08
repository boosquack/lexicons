import { toSvg } from 'kubai-icons';
import { PALETTE } from './palette.js';

const NS = 'http://www.w3.org/2000/svg';
export const VIEWBOX = '2 -1 27 27';

function filterMarkup(id, lit, shade) {
  const rim = (key, dx, dy, colour) =>
    `<feOffset in="b" dx="${dx}" dy="${dy}" result="o${key}"/>` +
    `<feComposite in="SourceAlpha" in2="o${key}" operator="arithmetic" k2="1" k3="-1" result="m${key}"/>` +
    `<feFlood flood-color="${colour}"/><feComposite in2="m${key}" operator="in" result="${key}"/>`;
  return `<filter id="${id}" x="-40" y="-40" width="111" height="111" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">` +
    `<feGaussianBlur in="SourceAlpha" stdDeviation="0.75" result="b"/>${rim('lo', -1.15, -1.3, shade)}${rim('hi', 1, 1.15, lit)}` +
    `<feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="lo"/><feMergeNode in="hi"/></feMerge></filter>`;
}

/** Source markup with this set's colours filled in, before shading. */
function sourceMarkup(icon, uid) {
  const [body, front, detail] = PALETTE[icon.hue];
  if (icon.art) {
    const art = icon.art.replaceAll('{body}', body).replaceAll('{front}', front).replaceAll('{detail}', detail);
    return `<svg xmlns="${NS}" viewBox="${VIEWBOX}" fill="none">${art}</svg>`;
  }
  const mid = icon.hue === 'cream' ? '#c5bbb4' : body;
  const accent = String.raw`var\(--ki-[ce],(?:var\(--ki-c,currentColor\)|currentColor)\)`;
  return toSvg(icon.base, { id: uid, size: 48 })
    .replace(new RegExp(String.raw`color-mix\(in srgb,${accent} ([\d.]+)%,#(fff|000)\)`, 'g'),
      (m, p, to) => (to === '000' || +p >= 80 ? detail : +p >= 55 ? mid : front))
    .replace(new RegExp(accent, 'g'), detail)
    .replace(/var\(--ki-w,#fff\)/g, '#fff');
}

/** Build the soft, puffy SVG element. Part ids are kept so part motion still works. */
export function render(icon, uid, doc = document) {
  const [body, front, , lit, shade] = PALETTE[icon.hue];
  const holder = doc.createElement('template');
  holder.innerHTML = sourceMarkup(icon, uid);
  const svg = holder.content.firstElementChild;
  svg.setAttribute('viewBox', VIEWBOX);

  for (const g of svg.querySelectorAll('linearGradient, radialGradient')) {
    const colour = g.id.startsWith('lo') ? body : g.id.startsWith('up') ? front : null;
    if (colour) for (const stop of g.querySelectorAll('stop')) stop.setAttribute('style', `stop-color:${colour}`);
  }

  const used = new Set();
  const solid = [];
  for (const el of svg.querySelectorAll('path, rect, circle, ellipse')) {
    if (el.closest('mask, clipPath')) continue;
    const fill = el.getAttribute('fill') || '';
    const stroke = el.getAttribute('stroke') || '';
    const outline = /url\(#ol-/.test(el.getAttribute('mask') || '') || el.closest('[mask^="url(#ol-"]') ||
      el.classList.contains('ol') || (fill === 'none' && stroke.startsWith('url(') && el.getAttribute('stroke-width') === '1');
    if (outline) { el.setAttribute('display', 'none'); continue; }
    const kind = /^url\(#(lo|up)/.test(fill) || fill === body || fill === front ? 'c' : /^#(fff|ffffff)$/i.test(fill) ? 'w' : null;
    if (!kind) continue;
    used.add(kind);
    el.setAttribute('filter', `url(#p${kind}-${uid})`);
    if (kind === 'c') solid.push(el);
  }
  for (const el of svg.querySelectorAll('[filter^="url(#sh-"], [filter^="url(#hi-"]')) el.removeAttribute('filter');

  // e.g. the avocado pit: recolour the last coloured shape
  if (icon.lastShapeColour && solid.length) {
    const el = solid[solid.length - 1];
    el.setAttribute('fill', icon.lastShapeColour);
    el.removeAttribute('filter');
  }

  const defs = svg.querySelector('defs') || svg.insertBefore(doc.createElementNS(NS, 'defs'), svg.firstChild);
  for (const kind of used) {
    const box = doc.createElement('template');
    box.innerHTML = `<svg>${filterMarkup(`p${kind}-${uid}`, kind === 'c' ? lit : '#ffffff', kind === 'c' ? shade : '#d3cbc6')}</svg>`;
    defs.appendChild(box.content.firstElementChild.firstElementChild);
  }
  return svg;
}
