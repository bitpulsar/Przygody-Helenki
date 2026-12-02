// Sterowanie: klawiatura (strzałki/WASD, spacja) i ekranowy pad.
import { G } from './state.js';
import { next, modalOpen } from './ui.js';

const held = new Set();
const order = [];
const press = d => { if (!held.has(d)) { held.add(d); order.push(d); } };
const release = d => { held.delete(d); const i = order.indexOf(d); if (i >= 0) order.splice(i, 1); };
export const curDir = () => order[order.length - 1] || null;

const KEYS = {
  ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right',
  w: 'up', s: 'down', a: 'left', d: 'right', W: 'up', S: 'down', A: 'left', D: 'right',
};

export function bindInput() {
  addEventListener('keydown', e => {
    if (modalOpen()) return;
    if (KEYS[e.key]) { e.preventDefault(); press(KEYS[e.key]); }
    else if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); next(); }
  });
  addEventListener('keyup', e => { if (KEYS[e.key]) release(KEYS[e.key]); });
  addEventListener('blur', () => { held.clear(); order.length = 0; });

  for (const b of document.querySelectorAll('.dpad button')) {
    const d = b.dataset.d;
    b.addEventListener('pointerdown', e => {
      e.preventDefault();
      b.setPointerCapture?.(e.pointerId);
      b.classList.add('on');
      if (G.dialog) next(); else press(d);
    });
    const up = () => { b.classList.remove('on'); release(d); };
    b.addEventListener('pointerup', up);
    b.addEventListener('pointercancel', up);
    b.addEventListener('lostpointercapture', up);
    b.addEventListener('contextmenu', e => e.preventDefault());
  }
}
