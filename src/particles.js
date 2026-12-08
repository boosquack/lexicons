/* ---------- particles ---------- */
export const SHAPE = {
  spark: '<path d="M5 0L6.2 3.8L10 5L6.2 6.2L5 10L3.8 6.2L0 5L3.8 3.8Z"/>', star: '<path d="M5 0L6.5 3.4L10 3.8L7.3 6.2L8.1 10L5 8L1.9 10L2.7 6.2L0 3.8L3.5 3.4Z"/>',
  bubble: '<circle cx="5" cy="5" r="3.8" fill="none" stroke="currentColor" stroke-width="1.4"/>', drop: '<path d="M5 0C7 3.500 8.500 5 8.500 6.800a3.500 3.300 0 0 1-7 0C1.500 5 3 3.500 5 0Z"/>',
  note: '<ellipse cx="3.4" cy="8" rx="2.600" ry="2"/><path d="M5.4 8V1L9 2.4V4L6.4 3V8Z"/>', heart: '<path d="M5 9C1 6.500 0 4.600 0 3a2.600 2.600 0 0 1 5-.9a2.600 2.600 0 0 1 5 .9C10 4.600 9 6.500 5 9Z"/>',
  chip: '<rect x="2" y="2" width="6" height="6" rx="1.500"/>', coin: '<circle cx="5" cy="5" r="4"/>', steam: '<circle cx="5" cy="5" r="4.500" opacity=".55"/>',
  air: '<rect x="0" y="4" width="10" height="2" rx="1"/>', zzz: '<path d="M2 1h6v1.600L4.600 7.400H8V9H2V7.400L5.400 2.600H2Z"/>', bee: '<ellipse cx="5" cy="5" rx="3.600" ry="2.600"/><ellipse cx="4" cy="2.400" rx="1.600" ry="1.400" opacity=".5"/>'
};
export function particles(host, kind, color) {
  if (!kind) return;
  var size = host.offsetWidth, i, e;
  function add(html, w, h, frames, dur, delay) {
    e = document.createElement('i'); e.className = 'fx'; e.style.width = w + 'px'; e.style.height = h + 'px'; e.style.color = color; e.innerHTML = html;
    host.appendChild(e); var el = e;
    el.animate(frames, { duration: dur, delay: delay, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'both' }).onfinish = function () { el.remove(); };
  }
  function at(x, y, s, r) { return 'translate(-50%,-50%) translate(' + x + 'px,' + y + 'px) scale(' + s + ') rotate(' + (r || 0) + 'deg)'; }
  if (kind === 'ring' || kind === 'wave') { for (i = 0; i < (kind === 'wave' ? 3 : 2); i++) add('', size * 0.7, size * 0.7, [{ transform: at(0, 0, 0.7), opacity: 0 }, { opacity: 0.7, offset: 0.2 }, { transform: at(0, 0, 1.7), opacity: 0 }], 800, i * 170); Array.prototype.slice.call(host.querySelectorAll('.fx')).forEach(function (n) { n.style.border = '2px solid ' + color; n.style.borderRadius = '50%'; }); return; }
  if (kind === 'flash') { add('', size, size, [{ transform: at(0, 0, 0.3), opacity: 0.95 }, { transform: at(0, 0, 1.4), opacity: 0 }], 420, 90); e.style.background = 'radial-gradient(circle,#fff 0 20%,transparent 65%)'; return; }
  if (kind === 'scan') { add('', size * 0.9, 3, [{ transform: at(0, -size * 0.35, 1), opacity: 1 }, { transform: at(0, size * 0.35, 1), opacity: 0.7 }], 420, 0); e.style.background = '#ff3355'; return; }
  var n = 7, s = Math.max(7, size * 0.15);
  for (i = 0; i < n; i++) {
    var a = i / n * Math.PI * 2 - 1.3, r = size * (0.62 + (i % 3) * 0.1), f;
    var x = Math.cos(a) * r, y = Math.sin(a) * r;
    if (kind === 'bubble' || kind === 'steam' || kind === 'note' || kind === 'zzz' || kind === 'heart') { var bx = (i - 3) * size * 0.14; f = [{ transform: at(bx, size * 0.1, 0.3), opacity: 0 }, { opacity: 1, offset: 0.25 }, { transform: at(bx + (i % 2 ? 9 : -9), -size * (0.55 + (i % 3) * 0.16), 1.1, i % 2 ? 14 : -14), opacity: 0 }]; }
    else if (kind === 'drop' || kind === 'chip' || kind === 'coin') f = [{ transform: at(0, 0, 0.4), opacity: 0 }, { transform: at(x * 0.8, y * 0.6 - size * 0.25, 1, 120), opacity: 1, offset: 0.4 }, { transform: at(x, size * 0.6, 0.7, 260), opacity: 0 }];
    else if (kind === 'air') f = [{ transform: at((i - 3) * 6 - size * 0.5, (i - 3) * size * 0.13, 0.4), opacity: 0 }, { opacity: 0.8, offset: 0.3 }, { transform: at((i - 3) * 6 + size * 0.7, (i - 3) * size * 0.13, 1.3), opacity: 0 }];
    else if (kind === 'orbit' || kind === 'bee') f = [0, 0.25, 0.5, 0.75, 1].map(function (p) { var b = a + p * 4; return { transform: at(Math.cos(b) * size * 0.65, Math.sin(b) * size * 0.4, 0.8), opacity: p === 0 || p === 1 ? 0 : 1 }; });
    else f = [{ transform: at(x * 0.3, y * 0.3, 0.2), opacity: 0 }, { opacity: 1, offset: 0.3 }, { transform: at(x, y, 1, 90), opacity: 0 }];
    add('<svg viewBox="0 0 10 10" fill="currentColor">' + SHAPE[kind === 'orbit' ? 'coin' : kind] + '</svg>', s, s, f, 850 + (i % 3) * 120, i * 35);
  }
}
