import { createElement, useEffect, useRef } from 'react';
import { mount } from './mount.js';

/** <Stillness icon={apple} size={64} /> */
export function Stillness({ icon, size = 48, trigger = 'hover', sound = true, volume = 0.6, label, ...rest }) {
  const ref = useRef(null);
  useEffect(() => {
    const handle = mount(ref.current, icon, { size, trigger, sound, volume, label });
    return () => handle.destroy();
  }, [icon, size, trigger, sound, volume, label]);
  return createElement('span', { ...rest, ref });
}
