export function arrow(from, to, pan) { return function (k) { k.N(0, 0.34, 0.42, { f: from, to: to, q: 2.5, a: 0.07, pan: pan }); k.T(from * 0.5, 0.02, 0.3, 0.05, { to: to * 0.5, a: 0.04, pan: pan }); }; }
export function lines(offsets) { return function (k) { offsets.forEach(function (p, i) { k.wood([587, 494, 440][i], i * 0.09, 0.1, [p, p]); }); }; }

