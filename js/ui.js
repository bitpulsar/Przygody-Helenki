// Interfejs: panel boczny, okno dialogowe, kreator postaci, ekran końcowy.
import { G, newGame, skipXmas, saveCfg, needBath, beachCoins } from './state.js';
import {
  NAMES, TOTAL_STARS, FLOWERS_NEEDED, SHELVES, KIDS, LIKE_MAX, FORT_NEED, CRAYON_NEED, PLUSH_NEED, SHELL_NEED, ICE_NEED,
  BAUBLE_NEED, CLOTHES,
} from './data/items.js';
import { XMAS } from './data/maps.js';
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
  fort: G.S.fort, fortneed: FORT_NEED,
  crayons: Math.min(CRAYON_NEED, G.S.inv.crayon), crayonneed: CRAYON_NEED,
  naps: Object.keys(G.S.naps).length, plushneed: PLUSH_NEED,
  shells: Math.min(SHELL_NEED, G.S.inv.shell), shellneed: SHELL_NEED,
  coins: beachCoins(), iceneed: ICE_NEED,
  tree: G.S.tree, treeneed: BAUBLE_NEED, baubles: Math.min(BAUBLE_NEED, G.S.tree + G.S.inv.bauble),
  clothes: G.S.warmKit ? CLOTHES.length : CLOTHES.filter(k => G.S.inv[k]).length, clothesneed: CLOTHES.length,
  hits: XMAS.snow.filter(k => G.S.hits[k]).length, hitneed: XMAS.snow.length, snowballs: G.S.inv.snowball,
});

// W nocy na górze listy zadań: co jeszcze trzeba zrobić przed snem.
// Po kolei: plecak na wieszak (przed kąpielą), kąpiel, ręcznik, mycie zębów, łóżeczko.
function bedtime(S) {
  if (S.wet) return QUESTS.mycie2;
  if (needBath()) return S.pack ? QUESTS.myciePack : QUESTS.nightBath;
  if (!S.teeth) return QUESTS.nightTeeth;
  return S.pack ? QUESTS.sleepPack : QUESTS.sleep;
}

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
  const packFirst = S.q.mycie === 1 && S.pack && S.q.tata === 2; // tata kazał najpierw zawiesić plecak
  if (S.q.zakupy === 3) q.splice(3, 0, [S.q.mycie === 4, packFirst ? QUESTS.myciePack : QUESTS['mycie' + S.q.mycie]]);
  q.splice(1, 0, [S.q.babcia === 6, QUESTS['babcia' + S.q.babcia]]); // wyprawa do babci Dorotki
  // przedszkole nr 14: najpierw sama wyprawa, a od przyjazdu także zadania pań i babci Dorotki
  const ml = S.q.malinki, mz = S.q.maluszki;
  const school = [[S.q.przedszkole === 5, QUESTS['przedszkole' + S.q.przedszkole]]];
  if (S.q.przedszkole >= 1) school.push(
    [ml === 4, ml === 1 && v.crayons >= v.crayonneed ? QUESTS.malinkiBack : QUESTS['malinki' + ml]],
    [mz === 2, mz === 1 && v.naps >= v.plushneed ? QUESTS.maluszkiBack : QUESTS['maluszki' + mz]],
  );
  q.splice(1, 0, ...school);
  // nad morzem (po przedszkolu): sama wycieczka, a na plaży zadania mamy i dziewczynki;
  // lody pojawiają się, kiedy Helenka ma już wszystkie monety
  const pl = S.q.plaza, mu = S.q.muszelki, bu = S.q.bursztyn, pi = S.q.pilka, lo = S.q.lody;
  const beach = pl ? [[pl === 4, QUESTS['plaza' + pl]]] : [];
  if (pl >= 2) {
    beach.push([mu === 2, mu === 1 && v.shells >= v.shellneed ? QUESTS.muszelkiBack : QUESTS['muszelki' + mu]]);
    if (bu) beach.push([bu === 2, bu === 1 && S.inv.amber ? QUESTS.bursztynBack : QUESTS['bursztyn' + bu]]);
    if (pi) beach.push([pi === 2, pi === 1 && S.inv.beachball ? QUESTS.pilkaBack : QUESTS['pilka' + pi]]);
    if (lo || v.coins >= v.iceneed) beach.push([lo === 2, QUESTS['lody' + lo]]);
  }
  q.splice(1 + school.length, 0, ...beach);
  // Wigilia u wujka Ernesta (rano po obiedzie u babci): sama wyprawa, a na miejscu choinka,
  // potem ciepłe ubrania i bitwa na śnieżki, a na koniec wigilijna kolacja
  const w = S.q.wiktoria, ch = S.q.choinka, sn = S.q.sniezki;
  const xmas = w ? [[w === 6, QUESTS[w === 1 || w === 5 ? 'wiktoria' + w : 'wiktoria6']]] : [];
  if (w >= 2) xmas.push([ch === 2, ch === 2 ? QUESTS.choinka2 : !ch ? QUESTS.choinka0
    : v.baubles >= v.treeneed ? QUESTS.choinkaBack : QUESTS.choinka1]);
  if (w >= 3) xmas.push(
    [S.warmKit, S.warmKit ? QUESTS.clothesDone : v.clothes >= v.clothesneed ? QUESTS.clothesGo : QUESTS.clothes],
    [sn === 2, QUESTS['sniezki' + sn]],
  );
  if (w >= 4) xmas.push([w >= 5, QUESTS[w >= 5 ? 'kolacja1' : 'kolacja0']]);
  q.splice(1 + school.length + beach.length + 1, 0, ...xmas); // zaraz po wyprawie do babci
  if (S.night) q.unshift([false, bedtime(S)]);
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

// Sen Helenki: śpi w łóżeczku na dole ekranu, a bańki snu lecą do gwiazdozbioru.
// Rysunek w pikselach 2× (ekran 160×120).
function dream(c, t) {
  const cfg = G.cfg, R = (col, x, y, w, h) => { c.fillStyle = col; c.fillRect(x, y, w, h); };
  c.save(); c.scale(2, 2);
  R('#241a4a', 0, 112, 160, 8); R('#2f2460', 0, 112, 160, 1);                  // podłoga sypialni
  R('#7a2e52', 24, 108, 2, 5); R('#7a2e52', 72, 108, 2, 5);                    // nóżki
  R('#c0507e', 20, 90, 5, 20); R('#e06d9e', 20, 90, 5, 2);                     // wezgłowie
  R('#c0507e', 70, 98, 5, 12); R('#e06d9e', 70, 98, 5, 2);                     // przy nóżkach
  R('#a83e68', 24, 104, 47, 4); R('#ffffff', 25, 101, 45, 3);                 // rama i materac
  R('#ffffff', 26, 96, 11, 5);                                                 // poduszka
  R(cfg.hair, 28, 92, 9, 6); R(cfg.skin, 32, 95, 6, 5);                        // głowa
  R('#2a1a2e', 34, 97, 2, 1); R('#c0507e', 36, 99, 1, 1);                      // zamknięte oczko, buzia
  const br = Math.round(Math.sin(t * 1.6));                                    // kołderka unosi się przy oddechu
  R('#ff9fc8', 37, 98 - br, 33, 5 + br); R('#ff9fc8', 44, 96 - br, 20, 2); R('#ffb6cf', 44, 96 - br, 20, 1);
  for (const x of [42, 51, 60]) { R('#ffd23f', x, 99 - br, 1, 1); R('#ffd23f', x - 1, 100 - br, 3, 1); }
  blit(c, ITEM.telescope, 80, 104, IPAL);                                      // teleskop stoi przy łóżeczku
  // Z z z
  c.fillStyle = '#c9b8ff';
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.5 + i / 3) % 1;
    c.globalAlpha = 1 - ph;
    const x = Math.round(40 + i * 3 + ph * 8), y = Math.round(86 - i * 5 - ph * 14), s = 4 + i;
    c.fillRect(x, y, s, 1); c.fillRect(x, y + s - 1, s, 1);                     // literka Z
    for (let j = 1; j < s - 1; j++) c.fillRect(x + s - 1 - j, y + j, 1, 1);
  }
  // bańki snu lecą do gwiazd
  c.fillStyle = '#ffffff';
  [[48, 80, 1.5], [56, 70, 2.5], [66, 60, 3.5]].forEach(([x, y, r], i) => {
    c.globalAlpha = 0.35 + 0.35 * Math.abs(Math.sin(t * 1.5 + i));
    c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
  });
  c.globalAlpha = 1;
  c.restore();
}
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
    dream(c, t);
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
    if (!G.started) { G.started = true; say(skipXmas() ? [...lines('skipXmas', vars()), ...lines('xmasInvite', vars())] : lines('intro', vars())); }
  });
  $('bLook').addEventListener('click', openCreator);
  $('bReset').addEventListener('click', () => {
    newGame(); closeDialog(); hud();
    say([...lines('reset', vars()), ...(skipXmas() ? lines('xmasInvite', vars()) : [])]);
  });
  $('bAgain').addEventListener('click', () => {
    cancelAnimationFrame(skyRaf);
    $('ending').classList.remove('on');
    newGame(); hud();
  });
  $('abtn').addEventListener('click', next);
  $('dlg').addEventListener('click', next);
}
