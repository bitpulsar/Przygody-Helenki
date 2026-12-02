// Logika ruchu: chodzenie, zbieranie, drzwi, wpadanie na postacie.
import { SPEED } from './config.js';
import { G, tile, npcAt, walkable } from './state.js';
import { DOORS, TOUCH } from './data/maps.js';
import { NAMES, TOTAL_STARS } from './data/items.js';
import { talk, chest, look, checkWin } from './story.js';
import { hud, toast, modalOpen } from './ui.js';
import { beep } from './audio.js';
import { curDir } from './input.js';

const DIRS = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };

function go(door) {
  const S = G.S;
  S.map = door.to; S.x = S.tx = door.x; S.y = S.ty = door.y;
  S.dir = door.dir; S.moving = false;
  G.flash = 0.4;
  beep(330, 0.1, 'triangle');
}

function arrive() {
  const S = G.S;
  const it = S.items.find(i => !i.got && i.m === S.map && i.x === S.x && i.y === S.y);
  if (it) {
    it.got = true;
    if (it.t === 'star') {
      S.stars++;
      toast('Gwiazdka! ' + S.stars + '/' + TOTAL_STARS);
      beep(1046, 0.12); setTimeout(() => beep(1318, 0.15), 90);
    } else {
      S.inv[it.t]++;
      toast('Znalazłaś: ' + NAMES[it.t] + '!');
      beep(660, 0.1); setTimeout(() => beep(990, 0.12), 80);
    }
    hud();
    checkWin();
  }
  const c = tile(S.x, S.y);
  const door = DOORS.find(d => d.map === S.map && d.tile === c);
  if (door) go(door);
}

export function update(dt) {
  const S = G.S;
  if (G.flash > 0) G.flash = Math.max(0, G.flash - dt);
  if (G.dialog || G.ended || modalOpen()) return;

  if (S.moving) {
    S.t += dt * SPEED; S.step += dt * SPEED;
    if (S.t >= 1) { S.x = S.tx; S.y = S.ty; S.moving = false; S.t = 0; arrive(); }
  }
  if (S.moving || G.dialog) return;

  const d = curDir();
  if (!d) { G.needRelease = false; return; }
  if (G.needRelease) return;

  S.dir = d;
  const nx = S.x + DIRS[d][0], ny = S.y + DIRS[d][1];
  const n = npcAt(nx, ny);
  if (n) return talk(n);
  if (tile(nx, ny) === 'C') return chest();
  if (TOUCH[tile(nx, ny)]) return look(TOUCH[tile(nx, ny)]);
  if (walkable(nx, ny)) { S.tx = nx; S.ty = ny; S.moving = true; S.t = 0; }
}
