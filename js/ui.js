// Interfejs: panel boczny, okno dialogowe, kreator postaci, ekran końcowy.
import { G, fresh, saveCfg } from './state.js';
import { NAMES, TOTAL_STARS, FLOWERS_NEEDED, SHELVES, KIDS, LIKE_MAX } from './data/items.js';
import { TOYS } from './data/rides.js';
import { T, QUESTS, COUNTER, MUSIC_BTN, fill, lines } from './data/dialogs.js';
import { musicOn, startMusic, toggleMusic } from './music.js';
import { blit, person, personPal, ITEM, IPAL, OPT } from './sprites.js';
import { beep, jingle } from './audio.js';

export const $ = id => document.getElementById(id);
export const vars = () => ({
  name: G.cfg.name.toLocaleUpperCase('pl'), stars: G.S.stars, total: TOTAL_STARS,
  flowers: Math.min(FLOWERS_NEEDED, G.S.inv.flower), need: FLOWERS_NEEDED,
  toys: Object.keys(G.S.toys).length, alltoys: TOYS,
  shelved: Object.keys(G.S.shelf).length, shelves: Object.keys(SHELVES).length,
  gifts: Object.values(KIDS).filter(k => G.S.inv[k.gift]).length, kids: Object.keys(KIDS).length,
});

function icon(c, t) {
  c.width = 8; c.height = 8;
  blit(c.getContext('2d'), ITEM[t], 0, 0, IPAL);
}

export function hud() {
  const S = G.S, v = vars();
  $('starN').textContent = fill(COUNTER.stars, v);
  $('hName').textContent = G.cfg.name.toLocaleUpperCase('pl');

  const bag = $('bag');
  bag.innerHTML = '';
  for (const k of Object.keys(S.inv)) {
    if (!S.inv[k]) continue;
    const d = document.createElement('div');
    d.className = 'slot';
    const c = document.createElement('canvas');
    c.className = 'ico';
    icon(c, k);
    d.append(c, document.createTextNode(S.inv[k] > 1 ? '× ' + S.inv[k] : NAMES[k]));
    bag.append(d);
  }
  if (!bag.children.length) bag.innerHTML = '<span class="empty">PUSTO. SZUKAJ BŁYSZCZĄCYCH RZECZY!</span>';
  $('bagCard').hidden = !S.pack; // plecak w panelu dopiero wtedy, gdy Helenka go założy

  const q = [
    [S.stars >= TOTAL_STARS, QUESTS.stars],
    [S.q.mama === 2, QUESTS['mama' + S.q.mama]],
    [S.q.cat === 2, S.q.cat === 0 ? QUESTS.cat0 : QUESTS.cat1],
    [S.q.dog === 2, S.q.dog === 0 ? QUESTS.dog0 : QUESTS.dog1],
    [S.q.zuzia === 2, S.q.zuzia === 0 ? QUESTS.zuzia0 : QUESTS.zuzia1],
    [v.toys >= TOYS, QUESTS.toys],
    [S.q.sprzedawczyni === 3, S.q.sprzedawczyni === 1 && v.shelved >= v.shelves ? QUESTS.aldiBack : QUESTS['aldi' + S.q.sprzedawczyni]],
    [v.gifts >= v.kids, S.inv.oreo ? QUESTS.kidsOreo : QUESTS.kids],
    [S.q.chest === 2, S.q.chest === 2 ? QUESTS.chest2 : S.inv.key ? QUESTS.chestKey : QUESTS.chest0],
  ];
  if (S.q.mama === 2) q.splice(2, 0, [S.q.zakupy === 3, QUESTS['zakupy' + S.q.zakupy]]);
  const ul = $('quests');
  ul.innerHTML = '';
  for (const [done, txt] of q) {
    const li = document.createElement('li');
    if (done) li.className = 'done';
    li.textContent = fill(txt, v);
    ul.append(li);
  }

  // sympatia dzieci, które Helenka już poznała: ♥ za każdy poziom
  const lk = $('likes');
  lk.innerHTML = '';
  for (const [id, k] of Object.entries(KIDS)) {
    const l = S.like[id];
    if (!l) continue;
    const li = document.createElement('li');
    const h = document.createElement('span');
    h.className = 'hearts';
    h.setAttribute('aria-label', 'SYMPATIA ' + l + ' Z ' + LIKE_MAX);
    for (let i = 0; i < LIKE_MAX; i++) {
      const b = document.createElement('b');
      b.textContent = '♥';
      if (i < l) b.className = 'on';
      h.append(b);
    }
    li.append(document.createTextNode(k.name), h);
    lk.append(li);
  }
  $('likeCard').hidden = !lk.children.length;
}

let toastT = null;
export function toast(t) {
  const f = $('flash');
  f.textContent = t;
  f.classList.add('on');
  clearTimeout(toastT);
  toastT = setTimeout(() => f.classList.remove('on'), 1300);
}

// ---------- dialogi ----------
export function say(ls, cb) {
  G.dialog = { lines: ls, i: 0, cb };
  showLine();
}
function showLine() {
  const [who, txt] = G.dialog.lines[G.dialog.i];
  $('dlgN').textContent = who;
  $('dlgT').textContent = txt;
  $('dlg').classList.add('on');
}
export function next() {
  if (!G.dialog) return;
  beep(880, 0.05);
  G.dialog.i++;
  if (G.dialog.i >= G.dialog.lines.length) {
    const cb = G.dialog.cb;
    G.dialog = null;
    $('dlg').classList.remove('on');
    G.needRelease = true;
    if (cb) cb();
  } else showLine();
}
export function closeDialog() {
  G.dialog = null;
  $('dlg').classList.remove('on');
}

// ---------- kreator postaci ----------
function swatches(id, list, key, isColor) {
  const el = $(id);
  el.innerHTML = '';
  for (const v of list) {
    const b = document.createElement('button');
    const val = isColor ? v : v[0];
    if (isColor) { b.style.background = v; b.setAttribute('aria-label', 'kolor ' + v); }
    else { b.className = 't'; b.textContent = v[1]; }
    if (G.cfg[key] === val) b.classList.add('sel');
    b.addEventListener('click', () => { G.cfg[key] = val; swatches(id, list, key, isColor); preview(); });
    el.append(b);
  }
}
function preview() {
  const c = $('prev').getContext('2d');
  c.clearRect(0, 0, 12, 16);
  blit(c, person('down', 0, G.cfg), 0, 0, personPal(G.cfg));
}
export function openCreator() {
  $('nm').value = G.cfg.name;
  swatches('swHair', OPT.hair, 'hair', true);
  swatches('swStyle', OPT.style, 'style');
  swatches('swSkin', OPT.skin, 'skin', true);
  swatches('swEyes', OPT.eyes, 'eyes', true);
  swatches('swOut', OPT.out, 'out', true);
  swatches('swGl', OPT.gl, 'gl');
  preview();
  $('creator').classList.add('on');
}
export const modalOpen = () => $('creator').classList.contains('on') || $('ending').classList.contains('on');

// ---------- zakończenie ----------
let skyRaf = 0;
export function ending() {
  G.ended = true;
  $('endT').textContent = fill(T.ending, vars());
  $('ending').classList.add('on');
  const c = $('sky').getContext('2d');
  const t0 = performance.now();
  const bg = [...Array(90)].map((_, i) => [(i * 97) % 320, (i * 53) % 170, (i % 3) + 1]);
  const con = [[60,40],[100,30],[140,55],[175,40],[215,60],[250,35],[230,95],[180,105],[130,90]];
  cancelAnimationFrame(skyRaf);
  (function frame(now) {
    const t = (now - t0) / 1000;
    const g = c.createLinearGradient(0, 0, 0, 240);
    g.addColorStop(0, '#0b0820'); g.addColorStop(1, '#3a2a78');
    c.fillStyle = g; c.fillRect(0, 0, 320, 240);
    for (const [x, y, s] of bg) {
      c.globalAlpha = 0.4 + 0.6 * Math.abs(Math.sin(t * s + x));
      c.fillStyle = '#fff'; c.fillRect(x, y, 1, 1);
    }
    c.globalAlpha = 1;
    const k = Math.floor(Math.min(con.length, t * 2));
    c.strokeStyle = '#ffd23f88'; c.lineWidth = 1; c.beginPath();
    for (let i = 0; i < k; i++) { const [x, y] = con[i]; i ? c.lineTo(x, y) : c.moveTo(x, y); }
    c.stroke();
    for (let i = 0; i < k; i++) { const [x, y] = con[i]; blit(c, ITEM.star, x - 4, y - 4, IPAL); }
    c.fillStyle = '#1b3a24'; c.fillRect(0, 200, 320, 40);
    c.fillStyle = '#24502f'; c.fillRect(0, 200, 320, 4);
    c.save(); c.scale(2, 2);
    blit(c, person('up', 0, G.cfg, G.S.pack), 70, 84, personPal(G.cfg));
    blit(c, ITEM.telescope, 80, 86, IPAL);
    c.restore();
    skyRaf = requestAnimationFrame(frame);
  })(t0);
  jingle();
}

// ---------- przyciski ----------
const musicLabel = () => { $('bMusic').textContent = musicOn ? MUSIC_BTN.on : MUSIC_BTN.off; };

export function bindUI() {
  icon($('icoStar'), 'star');
  musicLabel();
  $('bMusic').addEventListener('click', () => { toggleMusic(); musicLabel(); });
  $('bGo').addEventListener('click', () => {
    G.cfg.name = $('nm').value.trim() || 'Helena';
    saveCfg();
    $('creator').classList.remove('on');
    hud();
    beep(523, 0.1);
    startMusic();
    if (!G.started) { G.started = true; say(lines('intro', vars())); }
  });
  $('bLook').addEventListener('click', openCreator);
  $('bReset').addEventListener('click', () => {
    fresh(); closeDialog(); hud();
    say(lines('reset', vars()));
  });
  $('bAgain').addEventListener('click', () => {
    cancelAnimationFrame(skyRaf);
    $('ending').classList.remove('on');
    fresh(); hud();
  });
  $('abtn').addEventListener('click', next);
  $('dlg').addEventListener('click', next);
}
