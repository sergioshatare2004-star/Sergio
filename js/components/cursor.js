// Custom cursor (dot + trailing ring with labels) and magnetic buttons. Desktop only.
import { $, $$, fine, reduce } from '../lib/dom.js';

export function initCursor() {
  if (!fine || reduce) return;
  const ring = document.createElement('div'), dot = document.createElement('div');
  ring.className = 'cursor';
  ring.innerHTML = '<span></span>';
  dot.className = 'cursor-dot';
  document.body.append(ring, dot);
  document.body.classList.add('has-cursor');

  const label = $('span', ring), cls = document.body.classList;
  let x = -100, y = -100, rx = x, ry = y;
  addEventListener('pointermove', e => {
    x = e.clientX; y = e.clientY; cls.add('cur-on');
    dot.style.transform = `translate(${x}px,${y}px)`;
  });
  document.documentElement.addEventListener('mouseleave', () => cls.remove('cur-on'));
  document.addEventListener('pointerover', e => {
    const c = e.target.closest('[data-cursor]'), h = e.target.closest('a,button,[data-cursor]');
    cls.toggle('cur-lab', !!c);
    cls.toggle('cur-hov', !!h && !c);
    if (c) label.textContent = c.dataset.cursor;
  });
  (function loop() {
    rx += (x - rx) * .18; ry += (y - ry) * .18;
    ring.style.transform = `translate(${rx}px,${ry}px)`;
    requestAnimationFrame(loop);
  })();

  // magnetic buttons
  $$('.btn,.icon-btn').forEach(el => {
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px,${(e.clientY - r.top - r.height / 2) * .25}px)`;
    });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
  });
}
