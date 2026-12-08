import { icons, mount } from '../src/index.js';

const grid = document.getElementById('grid');
const tiles = Object.values(icons).map((icon) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.title = `Sound: ${icon.soundName}`;
  const handle = mount(button, icon, { size: 72, trigger: 'none' });
  button.insertAdjacentHTML('beforeend', `<small>${icon.name}</small>`);
  button.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') handle.move(); });
  button.addEventListener('click', () => handle.activate());
  grid.appendChild(button);
  return { icon, button, handle };
});

document.getElementById('q').addEventListener('input', (e) => {
  const q = e.target.value.trim().toLowerCase();
  for (const t of tiles) t.button.hidden = !t.icon.name.includes(q);
});
document.getElementById('all').addEventListener('click', () => {
  tiles.filter((t) => !t.button.hidden).forEach((t, i) => setTimeout(() => t.handle.move(), i * 28));
});
