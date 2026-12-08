/* ---------- gestures (Web Animations) ---------- */
function kf(list) { return list.map(function (v) { return { transform: v }; }); }
function nudge(x, y) { return [kf(['translate(0,0)', 'translate(' + -x * 6 + '%,' + -y * 6 + '%) scale(.94)', 'translate(' + x * 24 + '%,' + y * 24 + '%) scale(1.06)', 'translate(' + -x * 5 + '%,' + -y * 5 + '%)', 'translate(0,0)']), 850]; }
export const GESTURE = {
  bounce: [kf(['translateY(0) scale(1,1)', 'translateY(4%) scale(1.14,.82)', 'translateY(-28%) scale(.92,1.1)', 'translateY(3%) scale(1.12,.86)', 'translateY(-11%) scale(.97,1.04)', 'translateY(0) scale(1,1)']), 1000],
  pop: [kf(['scale(1)', 'scale(.78)', 'scale(1.24)', 'scale(.94)', 'scale(1.05)', 'scale(1)']), 750],
  shake: [kf(['translateX(0)', 'translateX(-11%) rotate(-7deg)', 'translateX(10%) rotate(6deg)', 'translateX(-7%) rotate(-4deg)', 'translateX(5%) rotate(3deg)', 'translateX(0)']), 650],
  ring: [kf(['rotate(0)', 'rotate(-17deg)', 'rotate(16deg)', 'rotate(-13deg)', 'rotate(11deg)', 'rotate(-7deg)', 'rotate(4deg)', 'rotate(0)']), 900],
  swing: [kf(['rotate(0)', 'rotate(22deg)', 'rotate(-17deg)', 'rotate(11deg)', 'rotate(-6deg)', 'rotate(0)']), 1300, '50% 8%'],
  rock: [kf(['rotate(0)', 'rotate(-14deg) translateX(-4%)', 'rotate(12deg) translateX(4%)', 'rotate(-7deg)', 'rotate(0)']), 1200, '50% 90%'],
  wobble: [kf(['scale(1,1)', 'scale(1.17,.84) rotate(-5deg)', 'scale(.86,1.15) rotate(5deg)', 'scale(1.09,.93) rotate(-3deg)', 'scale(.97,1.03)', 'scale(1,1)']), 950],
  squash: [kf(['scale(1,1)', 'scale(1.2,.76)', 'scale(.9,1.12)', 'scale(1.05,.96)', 'scale(1,1)']), 800, '50% 90%'],
  squeeze: [kf(['scale(1,1)', 'scale(.7,1.08)', 'scale(1.2,.94)', 'scale(.86,1.03)', 'scale(1,1)']), 950],
  spin: [kf(['rotate(0) scale(1)', 'rotate(-30deg) scale(.9)', 'rotate(380deg) scale(1.1)', 'rotate(360deg) scale(1)']), 1100],
  'spin-slow': [kf(['rotate(0)', 'rotate(200deg) scale(1.08)', 'rotate(360deg)']), 1700],
  flip: [kf(['perspective(300px) rotateY(0)', 'perspective(300px) rotateY(180deg) scale(1.15)', 'perspective(300px) rotateY(360deg)']), 900],
  float: [kf(['translate(0,0) rotate(0)', 'translate(5%,-20%) rotate(8deg)', 'translate(-5%,-27%) rotate(-7deg)', 'translate(3%,-12%) rotate(4deg)', 'translate(0,0) rotate(0)']), 1900],
  fly: [kf(['translate(0,0) rotate(0)', 'translate(-22%,-14%) rotate(-12deg)', 'translate(0,-24%) rotate(6deg)', 'translate(23%,-8%) rotate(13deg)', 'translate(7%,5%) rotate(-5deg)', 'translate(0,0) rotate(0)']), 1250],
  arc: [kf(['translate(0,0) rotate(0)', 'translate(-14%,8%) rotate(-30deg)', 'translate(10%,-30%) rotate(120deg)', 'translate(18%,-4%) rotate(250deg)', 'translate(0,0) rotate(360deg)']), 1100],
  drive: [kf(['translateX(0)', 'translateX(-9%) rotate(-3deg)', 'translateX(24%) rotate(2deg)', 'translateX(-5%) translateY(-3%)', 'translateX(0)']), 1100],
  chop: [kf(['rotate(0)', 'rotate(-48deg)', 'rotate(34deg)', 'rotate(24deg)', 'rotate(0)']), 800, '20% 90%'],
  slam: [kf(['translateY(0)', 'translateY(-22%)', 'translateY(8%) scale(1.14,.86)', 'translateY(-3%)', 'translateY(0)']), 700, '50% 90%'],
  heartbeat: [kf(['scale(1)', 'scale(1.2)', 'scale(1)', 'scale(1.14)', 'scale(1)']), 800],
  pulse: [kf(['scale(1,1)', 'scale(1.04,1.18)', 'scale(1.08,.9)', 'scale(.97,1.13)', 'scale(1,1)']), 850],
  flutter: [kf(['rotate(0) skewX(0)', 'rotate(-8deg) skewX(10deg)', 'rotate(7deg) skewX(-9deg)', 'rotate(-4deg) skewX(5deg)', 'rotate(0) skewX(0)']), 850],
  droop: [kf(['rotate(0) translateY(0)', 'rotate(-4deg) translateY(2%)', 'rotate(13deg) translateY(10%) scale(1,.9)', 'rotate(0) translateY(0)']), 1200, '50% 90%'],
  'nudge-up': nudge(0, -1), 'nudge-down': nudge(0, 1), 'nudge-left': nudge(-1, 0), 'nudge-right': nudge(1, 0),
  'nudge-up-left': nudge(-0.8, -0.8), 'nudge-up-right': nudge(0.8, -0.8), 'nudge-down-left': nudge(-0.8, 0.8), 'nudge-down-right': nudge(0.8, 0.8)
};

