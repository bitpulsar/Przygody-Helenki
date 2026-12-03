// ZABAWKI: ruchome części (siedziska, tarcza karuzeli, deska ważki)
// i miejsce, w którym podczas zabawy jest Helenka.
// Stelaże (słupki, belka, drabinka, ślizg) rysuje js/tiles.js.
import { G, map, tile, walkable } from './state.js';
import { RIDES } from './data/rides.js';

// Zabawka zajmuje kilka kafelków. Kotwica = jej lewy górny kafelek.
export function blockCol(ch, x, y) { let i = 0; while (tile(x - i - 1, y) === ch) i++; return i; }
export function blockRow(ch, x, y) { let i = 0; while (tile(x, y - i - 1) === ch) i++; return i; }
const anchor = (ch, x, y) => [x - blockCol(ch, x, y), y - blockRow(ch, x, y)];

// Jak mocno wychyla się zabawka: sama – leciutko, z Helenką – mocno.
// Wychylenie rośnie i maleje łagodnie, więc Helenka wsiada i wysiada na spokojnie.
function amp(ax, ay, idle, full) {
  const R = G.S.ride;
  if (!R || R.ax !== ax || R.ay !== ay) return idle;
  return idle + (full - idle) * Math.sin(Math.PI * (R.t / R.dur));
}

const ROPE = 17;
const swingAng = (ax, ay, i) => Math.sin(G.clock * 3.3 + i * 2.2) * (i ? 0.1 : amp(ax, ay, 0.1, 0.62));
const seesawAng = (ax, ay) => Math.sin(G.clock * 2.3) * amp(ax, ay, 0.07, 0.5);
const rockAng = (ax, ay) => Math.sin(G.clock * 4.4) * amp(ax, ay, 0.09, 0.55);

// Siedzisko huśtawki w pikselach świata; i = 0 lewe (dla Helenki), 1 prawe.
function seat(ax, ay, i) {
  const a = swingAng(ax, ay, i);
  const px = ax * 16 + 8 + i * 32, py = ay * 16 + 6;
  return [px + Math.sin(a) * ROPE, py + Math.cos(a) * ROPE];
}

// Gdzie stoi Helenka podczas zabawy: [x, y w pikselach świata, w którą stronę patrzy]
const POSE = {
  swing(R) { const [sx, sy] = seat(R.ax, R.ay, 0); return [sx - 6, sy - 13, 'down']; },
  seesaw(R) { return [R.ax * 16 - 1, R.ay * 16 - 5 + Math.sin(seesawAng(R.ax, R.ay)) * 7, 'down']; },
  rocker(R) {
    const a = rockAng(R.ax, R.ay);
    return [R.ax * 16 + 2 + Math.sin(a) * 5, R.ay * 16 - 11 - Math.abs(Math.sin(a)) * 2, 'down'];
  },
  merry(R) {
    const a = G.S.spin;
    return [R.ax * 16 + 16 + Math.cos(a) * 12 - 6, R.ay * 16 + 16 + Math.sin(a) * 7 - 12, 'down'];
  },
  // Zjeżdżalnia: najpierw wejście po drabince, potem zjazd (coraz szybciej).
  slide(R) {
    const u = R.t / R.dur;
    const lad = R.ax * 16 + 2, chute = (R.ax + 1) * 16 + 2;
    const top = R.ay * 16 - 1, bot = (R.ay + 3) * 16 - 1;
    if (u < 0.5) return [lad, bot + (top - bot) * (u / 0.5), 'up'];
    if (u < 0.62) return [lad + (chute - lad) * ((u - 0.5) / 0.12), top, 'right'];
    const p = (u - 0.62) / 0.38;
    return [chute, top + (bot - top) * p * p, 'down'];
  },
};

// Pozycja Helenki na zabawce. Na początku i na końcu łagodnie wchodzi i schodzi.
export function ridePose() {
  const R = G.S.ride;
  if (!R) return null;
  const [px, py, dir] = POSE[R.id](R);
  const u = R.t / R.dur, k = Math.min(1, Math.min(u, 1 - u) / 0.16);
  const t = u < 0.5 ? R.from : R.to;
  const bx = t[0] * 16 + 2, by = t[1] * 16 - 1;
  return { px: bx + (px - bx) * k, py: by + (py - by) * k, dir: k > 0.55 ? dir : R.dir };
}

// Helenka weszła na zabawkę: zapamiętujemy, skąd przyszła i gdzie zejdzie.
export function startRide(ch, x, y) {
  const S = G.S, def = RIDES[ch], [ax, ay] = anchor(ch, x, y);
  const out = def.id === 'slide' ? [ax + 1, ay + 3] : null;
  S.ride = {
    id: def.id, name: def.name, key: def.key, dur: def.dur, t: 0, ax, ay,
    from: [S.x, S.y], to: out && walkable(out[0], out[1]) ? out : [S.x, S.y], dir: S.dir,
  };
}

// Zegar zabawy. Zwraca zabawkę, gdy animacja się właśnie skończyła.
export function tickRide(dt) {
  const S = G.S;
  S.spin += dt * (S.ride && S.ride.id === 'merry' ? 3.2 : 0.45);
  const R = S.ride;
  if (!R) return null;
  R.t += dt;
  if (R.t < R.dur) return null;
  S.ride = null;
  S.x = S.tx = R.to[0]; S.y = S.ty = R.to[1];
  S.dir = R.dir; S.moving = false; S.t = 0;
  G.needRelease = true;
  return R;
}

// ---------- ruchome części ----------
const pixLine = (c, x1, y1, x2, y2, n) => {
  for (let i = 0; i <= n; i++)
    c.fillRect(Math.round(x1 + (x2 - x1) * (i / n)), Math.round(y1 + (y2 - y1) * (i / n)), 1, 1);
};

const MOVE = {
  slide() { /* zjeżdżalnia nie ma ruchomych części */ },

  swing(c, X, Y, ax, ay) {
    for (let i = 0; i < 2; i++) {
      const [wx, wy] = seat(ax, ay, i);
      const ex = wx - ax * 16 + X, ey = wy - ay * 16 + Y;
      const px = X + 8 + i * 32, py = Y + 6;
      c.fillStyle = '#4a3a2a';
      pixLine(c, px - 3, py, ex - 3, ey, ROPE);
      pixLine(c, px + 3, py, ex + 3, ey, ROPE);
      c.fillStyle = i ? '#ffd23f' : '#ff7eb6';
      c.fillRect(Math.round(ex) - 4, Math.round(ey), 8, 3);
      c.fillStyle = '#0002';
      c.fillRect(Math.round(ex) - 3, Y + 29, 6, 2);
    }
  },

  merry(c, X, Y) {
    const r = G.S.spin, mx = X + 16, my = Y + 16;
    const col = ['#e5484d', '#3b82f6', '#ffd23f', '#2bb3a7'];
    c.fillStyle = '#7a3fc0'; c.beginPath(); c.ellipse(mx, my + 2, 14, 9, 0, 0, 6.3); c.fill();
    c.fillStyle = '#9b5de5'; c.beginPath(); c.ellipse(mx, my, 14, 9, 0, 0, 6.3); c.fill();
    c.fillStyle = '#b98cf5'; c.beginPath(); c.ellipse(mx, my - 1, 9, 5, 0, 0, 6.3); c.fill();
    for (let i = 0; i < 4; i++) {
      const a = r + (i * Math.PI) / 2;
      const ex = mx + Math.cos(a) * 12, ey = my + Math.sin(a) * 7;
      c.fillStyle = '#ffd23f'; pixLine(c, mx, my, ex, ey, 12);
      c.fillStyle = col[i]; c.fillRect(Math.round(ex) - 3, Math.round(ey) - 2, 6, 4);
      c.fillStyle = '#fff6'; c.fillRect(Math.round(ex) - 3, Math.round(ey) - 2, 6, 1);
    }
    c.fillStyle = '#c7ccd6'; c.fillRect(mx - 1, my - 14, 3, 14);
    c.fillStyle = '#ffd23f'; c.fillRect(mx - 3, my - 16, 7, 3);
  },

  rocker(c, X, Y, ax, ay) {
    const a = rockAng(ax, ay);
    const bx = Math.round(X + Math.sin(a) * 5), by = Math.round(Y - Math.abs(Math.sin(a)) * 2);
    c.fillStyle = '#e5484d'; c.fillRect(bx + 1, by + 4, 13, 6); c.fillRect(bx + 10, by, 5, 5);
    c.fillStyle = '#ff8d90'; c.fillRect(bx + 1, by + 4, 13, 2);
    c.fillStyle = '#ffd23f'; c.fillRect(bx + 14, by + 2, 2, 2); c.fillRect(bx + 4, by - 1, 2, 5);
    c.fillStyle = '#2a1a2e'; c.fillRect(bx + 12, by + 1, 1, 1);
    c.fillStyle = '#ffd23f'; c.fillRect(bx, by + 3, 2, 4);
  },

  seesaw(c, X, Y, ax, ay) {
    const dy = Math.sin(seesawAng(ax, ay)) * 7;
    for (let i = 0; i <= 26; i++) {
      const yy = Math.round(Y + 9 + dy - 2 * dy * (i / 26));
      c.fillStyle = '#d9995a'; c.fillRect(X + 3 + i, yy, 1, 2);
      c.fillStyle = '#b5793f'; c.fillRect(X + 3 + i, yy + 2, 1, 1);
    }
    const ly = Math.round(Y + 9 + dy), ry = Math.round(Y + 9 - dy);
    c.fillStyle = '#ffd23f'; c.fillRect(X + 4, ly - 4, 2, 5); c.fillRect(X + 26, ry - 4, 2, 5);
    // na drugim końcu huśta się różowy miś
    c.fillStyle = '#ff9fc8';
    c.fillRect(X + 22, ry - 9, 2, 2); c.fillRect(X + 28, ry - 9, 2, 2); c.fillRect(X + 22, ry - 8, 8, 7);
    c.fillStyle = '#2a1a2e'; c.fillRect(X + 24, ry - 6, 1, 1); c.fillRect(X + 27, ry - 6, 1, 1);
    c.fillStyle = '#c0506a'; c.fillRect(X + 25, ry - 4, 2, 1);
  },
};

// Rysuje ruchome części wszystkich zabawek na mapie (po kafelkach, przed postaciami).
export function drawToys(cx, camX, camY) {
  const m = map();
  for (let y = 0; y < m.length; y++)
    for (let x = 0; x < m[y].length; x++) {
      const ch = m[y][x], def = RIDES[ch];
      if (!def || tile(x - 1, y) === ch || tile(x, y - 1) === ch) continue;
      MOVE[def.id](cx, x * 16 - camX, y * 16 - camY, x, y);
    }
}
