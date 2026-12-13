// Punkt startowy gry.
import { TS, VW, VH } from './config.js';
import { G, newGame } from './state.js';
import { update } from './game.js';
import { draw } from './render.js';
import { bindInput } from './input.js';
import { bindUI, hud, openCreator } from './ui.js';
import { tickMusic } from './music.js';

const cv = document.getElementById('game');
cv.width = VW * TS;
cv.height = VH * TS;
const cx = cv.getContext('2d');

newGame();
bindUI();
bindInput();
hud();
openCreator();

let last = performance.now();
function loop(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  G.clock += dt;
  update(dt);
  tickMusic(dt);
  draw(cv, cx);
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
