// FABUŁA: co się dzieje przy rozmowie z postaciami, zabawie i otwieraniu skrzyni.
import { G } from './state.js';
import { TOTAL_STARS, FLOWERS_NEEDED } from './data/items.js';
import { TOYS } from './data/rides.js';
import { lines } from './data/dialogs.js';
import { say, hud, toast, ending, vars } from './ui.js';
import { beep, jingle } from './audio.js';

const L = key => lines(key, vars());

export function talk(npc) {
  const S = G.S;
  switch (npc.id) {
    case 'mama':
      if (S.q.mama === 0) { S.q.mama = 1; say(L('mamaStart'), hud); }
      else if (S.q.mama === 1 && S.inv.flower >= FLOWERS_NEEDED) {
        S.inv.flower -= FLOWERS_NEEDED; S.q.mama = 2; S.inv.cookie++;
        jingle(); say(L('mamaDone'), hud);
      }
      else if (S.q.mama === 1) say(L('mamaProgress'));
      else say(L('mamaAfter'));
      break;

    case 'cat':
      if (S.inv.ball) {
        S.inv.ball = 0; S.q.cat = 2; S.stars++;
        jingle(); say(L('catGive'), () => { hud(); checkWin(); });
      }
      else if (S.q.cat === 2) say(L('catAfter'));
      else { S.q.cat = 1; say(L('catStart'), hud); }
      break;

    // Gargamel chce ciasteczko. Po poczęstunku zostaje przyjacielem i chodzi za Helenką.
    case 'dog':
      if (S.inv.cookie) {
        S.inv.cookie--; S.q.dog = 2; S.stars++;
        S.pet = { x: npc.x, y: npc.y, tx: npc.x, ty: npc.y, dir: 'down', moving: false };
        jingle(); say(L('dogGive'), () => { hud(); checkWin(); });
      }
      else if (S.q.dog === 1) say(L('dogWait'));
      else { S.q.dog = 1; say(L('dogStart'), hud); }
      break;

    case 'zuzia':
      if (S.inv.shovel && S.q.zuzia >= 1) {
        S.inv.shovel = 0; S.q.zuzia = 2; S.stars++;
        jingle(); say(L('zuziaGive'), () => { hud(); checkWin(); });
      }
      else if (S.q.zuzia === 2) say(L('zuziaAfter'));
      else { S.q.zuzia = 1; say(L('zuziaStart'), hud); }
      break;
  }
}

// Rzeczy w domu: krótki tekst po wejściu w nie (mikrofon jeszcze gra melodyjkę).
export function look(key) {
  if (key === 'mic') jingle(); else beep(440, 0.08, 'triangle');
  say(L(key));
}

// Koniec zabawy na placu: pierwszy raz z opowiadaniem, potem już tylko okrzyk.
// Za wypróbowanie wszystkich zabawek jest gwiazdka.
export function played(ride) {
  const S = G.S;
  if (S.toys[ride.id]) { toast(ride.name + '! Super!'); return beep(760, 0.08, 'triangle'); }
  S.toys[ride.id] = true;
  if (Object.keys(S.toys).length < TOYS) { beep(880, 0.1); return say(L(ride.key), hud); }
  S.stars++;
  jingle();
  say([...L(ride.key), ...L('toysAll')], () => { hud(); checkWin(); });
}

export function chest() {
  const S = G.S;
  if (S.open) return say(L('chestEmpty'));
  if (!S.inv.key) return say(L('chestLocked'));
  S.inv.key = 0; S.open = true; S.q.chest = 2; S.inv.telescope = 1;
  jingle();
  const ls = L('chestOpen');
  if (S.stars < TOTAL_STARS) ls.push(...L('chestNeedStars'));
  say(ls, () => { hud(); checkWin(); });
}

export function checkWin() {
  if (G.S.inv.telescope && G.S.stars >= TOTAL_STARS && !G.ended) say(L('win'), ending);
}
