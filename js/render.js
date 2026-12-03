// Rysowanie klatki: mapa, zabawki, przedmioty, postacie, bohaterka.
import { TS, VW, VH } from './config.js';
import { G, map, tile, npcHidden } from './state.js';
import { NPCS } from './data/items.js';
import { drawTile } from './tiles.js';
import { drawToys, ridePose } from './rides.js';
import { blit, person, personPal, ANIM, ITEM, IPAL, NPC_LOOK } from './sprites.js';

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
    const waiting = n.id in S.q && S.q[n.id] < 2; // wykrzyknik, dopóki zadanie postaci nie jest skończone
    if (waiting) {
      cx.fillStyle = '#ffd23f';
      cx.fillRect(X + 7, Y - 8 + b, 2, 5);
      cx.fillRect(X + 7, Y - 2 + b, 2, 2);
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

  // bohaterka (na zabawce ma swoje miejsce i nie przebiera nóżkami)
  const pose = ridePose();
  const fr = !pose && S.moving ? Math.floor(S.step * 2) % 2 : 0;
  const dir = pose ? pose.dir : S.dir;
  const hx = Math.round(pose ? pose.px - camX : fx - camX + 2);
  const hy = Math.round(pose ? pose.py - camY : fy - camY - 1 - (fr ? 1 : 0));
  if (!pose) {
    cx.fillStyle = '#0003';
    cx.fillRect(Math.round(fx - camX) + 3, Math.round(fy - camY) + 14, 10, 2);
  }
  blit(cx, person(dir, fr, G.cfg), hx, hy, personPal(G.cfg), dir === 'left');

  if (G.flash > 0) {
    cx.fillStyle = 'rgba(10,6,25,' + Math.min(1, G.flash * 2.5) + ')';
    cx.fillRect(0, 0, cv.width, cv.height);
  }
}
