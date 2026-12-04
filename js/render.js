// Rysowanie klatki: mapa, zabawki, przedmioty, postacie, bohaterka.
import { TS, VW, VH } from './config.js';
import { G, map, tile, npcHidden, npcWaiting } from './state.js';
import { NPCS, KIDS, LIKE_MAX } from './data/items.js';
import { drawTile } from './tiles.js';
import { drawToys, ridePose } from './rides.js';
import { blit, person, personPal, ANIM, ITEM, IPAL, NPC_LOOK, HEART } from './sprites.js';

const LOVE = { h: '#ff4f86' }, NOLOVE = { h: '#ffffff88' };

// Pani z Aldi trzyma Helenkę na rękach: Helenka łagodnie przechodzi do niej, podskakuje i wraca.
function hugPose() {
  const S = G.S, H = S.hug;
  if (!H) return null;
  const u = Math.min(1, H.t / H.dur), k = Math.min(1, Math.min(u, 1 - u) / 0.18);
  const bx = S.x * TS + 2, by = S.y * TS - 1;
  const tx = H.n.x * TS + 9, ty = H.n.y * TS - 8 - Math.abs(Math.sin(H.t * 4)) * 2;
  return { px: bx + (tx - bx) * k, py: by + (ty - by) * k, dir: 'down', k };
}

export function draw(cv, cx) {
  const S = G.S, m = map();
  const W = m[0].length * TS, H = m.length * TS;
  const fx = (S.moving ? S.x + (S.tx - S.x) * S.t : S.x) * TS;
  const fy = (S.moving ? S.y + (S.ty - S.y) * S.t : S.y) * TS;
  const camX = Math.round(Math.max(0, Math.min(W - VW * TS, fx + 8 - (VW * TS) / 2)));
  const camY = Math.round(Math.max(0, Math.min(H - VH * TS, fy + 8 - (VH * TS) / 2)));

  cx.fillStyle = '#000';
  cx.fillRect(0, 0, cv.width, cv.height);

  const x0 = Math.floor(camX / TS), y0 = Math.floor(camY / TS);
  for (let y = y0; y <= y0 + VH; y++)
    for (let x = x0; x <= x0 + VW; x++) {
      const c = tile(x, y);
      if (c !== '#') drawTile(cx, c, x, y, x * TS - camX, y * TS - camY);
    }

  // ruchome części zabawek na placu (siedziska, tarcza karuzeli, deska ważki)
  drawToys(cx, camX, camY);

  // przedmioty (lekko podskakują)
  for (const it of S.items) {
    if (it.got || it.m !== S.map) continue;
    const b = Math.round(Math.sin(G.clock * 4 + it.x) * 1.5);
    cx.fillStyle = '#0003';
    cx.fillRect(it.x * TS - camX + 4, it.y * TS - camY + 13, 8, 2);
    blit(cx, ITEM[it.t], it.x * TS - camX + 4, it.y * TS - camY + 3 + b, IPAL);
  }

  // postacie
  for (const n of NPCS) {
    if (n.map !== S.map || npcHidden(n)) continue;
    const X = n.x * TS - camX, Y = n.y * TS - camY, b = Math.floor(G.clock * 2) % 2;
    const look = NPC_LOOK[n.id];
    cx.fillStyle = '#0003';
    cx.fillRect(X + 3, Y + 14, 10, 2);
    if (look.cfg) blit(cx, person('down', 0, look.cfg), X + 2, Y - 1 + b, look.pal);
    else blit(cx, ANIM[n.id], X + 2, Y + 5 + b, look.pal);
    const like = n.id in KIDS ? S.like[n.id] : 0;
    if (like) // sympatia dziecka: serduszka nad głową
      for (let i = 0; i < LIKE_MAX; i++) blit(cx, HEART, X - 1 + i * 6, Y - 6 + b, i < like ? LOVE : NOLOVE);
    if (npcWaiting(n)) { // wykrzyknik, dopóki zadanie postaci nie jest skończone
      const up = like ? 6 : 0;
      cx.fillStyle = '#ffd23f';
      cx.fillRect(X + 7, Y - 8 - up + b, 2, 5);
      cx.fillRect(X + 7, Y - 2 - up + b, 2, 2);
    }
  }

  // Gargamel, kiedy już chodzi za Helenką
  if (S.pet) {
    const p = S.pet;
    const px = Math.round((p.moving ? p.x + (p.tx - p.x) * S.t : p.x) * TS) - camX;
    const py = Math.round((p.moving ? p.y + (p.ty - p.y) * S.t : p.y) * TS) - camY;
    const b = p.moving ? Math.floor(G.clock * 8) % 2 : 0;
    cx.fillStyle = '#0003';
    cx.fillRect(px + 3, py + 14, 10, 2);
    blit(cx, ANIM.dog, px + 2, py + 5 - b, NPC_LOOK.dog.pal);
  }

  // bohaterka (na zabawce i na rękach ma swoje miejsce i nie przebiera nóżkami)
  const hug = hugPose();
  const pose = ridePose() || hug;
  const fr = !pose && S.moving ? Math.floor(S.step * 2) % 2 : 0;
  const dir = pose ? pose.dir : S.dir;
  const hx = Math.round(pose ? pose.px - camX : fx - camX + 2);
  const hy = Math.round(pose ? pose.py - camY : fy - camY - 1 - (fr ? 1 : 0));
  if (!pose) {
    cx.fillStyle = '#0003';
    cx.fillRect(Math.round(fx - camX) + 3, Math.round(fy - camY) + 14, 10, 2);
  }
  blit(cx, person(dir, fr, G.cfg), hx, hy, personPal(G.cfg), dir === 'left');

  if (hug && hug.k > 0.6) {
    const H = S.hug, pal = NPC_LOOK[H.n.id].pal;
    // ręce pani obejmują Helenkę
    cx.fillStyle = pal.o; cx.fillRect(hx - 2, hy + 11, 6, 2);
    cx.fillStyle = pal.s; cx.fillRect(hx + 4, hy + 11, 4, 2);
    // serduszka lecą do góry
    for (let i = 0; i < 3; i++) {
      const ph = (H.t * 0.9 + i / 3) % 1;
      cx.globalAlpha = 1 - ph;
      blit(cx, HEART, Math.round(H.n.x * TS + 6 + Math.sin((H.t + i) * 3) * 6) - camX,
        Math.round(H.n.y * TS - 12 - ph * 20) - camY, LOVE);
    }
    cx.globalAlpha = 1;
  }

  if (G.flash > 0) {
    cx.fillStyle = 'rgba(10,6,25,' + Math.min(1, G.flash * 2.5) + ')';
    cx.fillRect(0, 0, cv.width, cv.height);
  }
}
