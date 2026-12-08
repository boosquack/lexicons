// <stillness-icon name="apple" size="64"></stillness-icon>
import { mount } from './mount.js';
import { icons } from './index.js';

class StillnessIcon extends HTMLElement {
  static observedAttributes = ['name', 'size', 'trigger', 'sound', 'label'];
  connectedCallback() { this.draw(); }
  disconnectedCallback() { this.handle?.destroy(); this.handle = null; }
  attributeChangedCallback() { if (this.isConnected) this.draw(); }
  draw() {
    this.handle?.destroy();
    this.handle = null;
    const icon = icons[this.getAttribute('name')];
    if (!icon) return;
    this.handle = mount(this, icon, {
      size: Number(this.getAttribute('size')) || 48,
      trigger: this.getAttribute('trigger') || 'hover',
      sound: this.getAttribute('sound') !== 'off',
      label: this.getAttribute('label') || undefined,
    });
  }
}

if (!customElements.get('stillness-icon')) customElements.define('stillness-icon', StillnessIcon);
export { StillnessIcon };
