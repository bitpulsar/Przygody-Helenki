// Logika ruchu: chodzenie, zbieranie, drzwi, wpadanie na postacie i zabawki.
import { SPEED, GET_TIME } from './config.js';
import { G, tile, npcAt, walkable } from './state.js';
import { DOORS, TOUCH, WASH, SINK, LUNCH, SCHOOL, WARN, BEACH, XMAS } from './data/maps.js';
import { NAMES, SHELVES, STOCK, TOWELS } from './data/items.js';
import { COUNTER, fill } from './data/dialogs.js';
import { RIDES } from './data/rides.js';
import { startRide, tickRide } from './rides.js';
import {
  talk, chest, look, played, checkWin, shelf, stock, tickHug, hanger, forgotPack, tickWear,
  wash, tickWash, towel, tickDry, teeth, tickBrush, bed, tickSleep, dadComes, tickDad, nightStay,
  tickPhone, phone, warn, car, tickDrive, fort, tickFort, lunch, tickLunch,
  tickEscort, paint, tickPaint, nap, iceShop, tickPicnic,
  tree, tickLift, dressUp, tickDress, undress, snowPile, tickThrow, supper, tickSupper,
} from './story.js';
import { hud, toast, modalOpen, vars } from './ui.js';
import { beep, fanfare } from './audio.js';
import { duckMusic } from './music.js';
import { curDir } from './input.js';

const DIRS = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };

// Gargamel idzie tam, gdzie Helenka właśnie była.
function petFollow(dir) {
  const S = G.S;
  if (!S.pet) return;
  S.pet.tx = S.x; S.pet.ty = S.y; S.pet.dir = dir; S.pet.moving = true;
}

// Czy przejście leży na kafelku (x, y): `at` to jeden kafelek [x, y] albo lista kafelków.
const doorHere = (at, x, y) => !at || (Array.isArray(at[0]) ? at : [at]).some(([ax, ay]) => ax === x && ay === y);
// Przejście na inną mapę na kafelku (x, y) bieżącej mapy (albo undefined).
function doorAt(x, y) {
  const c = tile(x, y);
  return DOORS.find(d => d.map === G.S.map && d.tile === c && doorHere(d.at, x, y));
}

function go(door) {
  const S = G.S;
  S.map = door.to; S.x = S.tx = door.x; S.y = S.ty = door.y;
  S.dir = door.dir; S.moving = false;
  if (door.dirt) S.clean = false; // na dworze Helenka się brudzi: przed snem znowu kąpiel
  if (door.undress) undress();    // w ciepłym domu zdejmuje czapkę, szalik i rękawiczki
  if (S.pet) { S.pet.x = S.pet.tx = door.x; S.pet.y = S.pet.ty = door.y; S.pet.moving = false; }
  G.flash = 0.4;
  beep(330, 0.1, 'triangle');
}

function arrive() {
  const S = G.S;
  const it = S.items.find(i => !i.got && i.m === S.map && i.x === S.x && i.y === S.y);
  if (it) {
    it.got = true;
    if (it.t === 'star') {
      // Helenka podnosi gwiazdkę nad głowę; checkWin dopiero, kiedy opuści ręce (tickGet).
      S.stars++;
      S.get = { t: 0, dur: GET_TIME };
      toast(fill(COUNTER.starToast, vars()));
      fanfare();
      duckMusic(GET_TIME); // muzyka cichnie, dopóki Helenka trzyma gwiazdkę
    } else {
      S.inv[it.t]++;
      toast('ZNALAZŁAŚ: ' + NAMES[it.t] + '!');
      beep(660, 0.1); setTimeout(() => beep(990, 0.12), 80);
    }
    hud();
    if (!S.get) checkWin();
  }
  const door = doorAt(S.x, S.y);
  if (door) go(door);
}

// Zegar podnoszenia gwiazdki. Zwraca true, kiedy Helenka właśnie opuściła ręce.
function tickGet(dt) {
  const A = G.S.get;
  if (!A) return false;
  A.t += dt;
  if (A.t < A.dur) return false;
  G.S.get = null;
  return true;
}

export function update(dt) {
  const S = G.S;
  if (G.flash > 0) G.flash = Math.max(0, G.flash - dt);
  if (modalOpen()) return;

  const done = tickRide(dt);   // zabawki kręcą się też podczas rozmowy
  if (done) played(done);
  tickHug(dt);                 // przytulanie z panią z Aldika też trwa podczas rozmowy
  tickWear(dt);                // zakładanie i odwieszanie plecaka
  tickDad(dt);                 // tata idzie do Helenki, a potem wraca do sypialni
  tickWash(dt);                // kąpiel w wannie albo pod prysznicem
  tickDry(dt);                 // wycieranie się ręcznikiem
  tickBrush(dt);               // mycie zębów przy umywalce
  tickSleep(dt);               // zasypianie w łóżeczku
  tickPhone();                 // telefon w korytarzu dzwoni, dopóki Helenka go nie odbierze
  tickDrive(dt);               // Opelek jedzie do babci albo do domu
  tickFort(dt);                // Helenka siedzi w domku z poduszek
  tickLunch(dt);               // obiad u babci
  tickEscort(dt);              // tata odprowadza Helenkę pod drzwi przedszkola
  tickPaint(dt);               // rysowanie malinki w przedszkolu
  tickPicnic(dt);              // lody na ręczniku z mamą i tatą nad morzem
  tickLift(dt);                // tata podnosi Helenkę do czubka choinki
  tickDress(dt);               // ciepłe ubieranie się przed wyjściem na śnieg
  tickThrow(dt);               // wymiana śnieżek w ogrodzie
  tickSupper(dt);              // wigilijna kolacja
  if (tickGet(dt)) checkWin(); // po gwiazdce: może to już była ostatnia?
  const dadIn = S.dad && !S.dad.back; // Helenka czeka, aż tata do niej podejdzie
  const inCar = S.drive && !S.drive.alone; // Helenka jedzie Opelkiem (a nie tylko patrzy, jak tata odjeżdża)
  const led = S.escort && S.escort.phase !== 'back'; // tata prowadzi Helenkę pod drzwi przedszkola
  if (S.ride || S.hug || S.get || S.wear || S.bath || S.dry || S.brush || S.sleep || inCar || S.inFort || S.lunch
    || S.draw || S.picnic || S.lift || S.dress || S.throw || S.supper || led || dadIn || G.dialog || G.ended) return;

  if (S.moving) {
    S.t += dt * SPEED; S.step += dt * SPEED;
    if (S.t >= 1) {
      S.x = S.tx; S.y = S.ty; S.moving = false; S.t = 0;
      if (S.pet) { S.pet.x = S.pet.tx; S.pet.y = S.pet.ty; S.pet.moving = false; }
      arrive();
    }
  }
  if (S.moving || G.dialog) return;
  if (dadComes()) return; // przed kąpielą tata wychodzi z sypialni po plecak

  const d = curDir();
  if (!d) { G.needRelease = false; return; }
  if (G.needRelease) return;

  S.dir = d;
  const nx = S.x + DIRS[d][0], ny = S.y + DIRS[d][1];
  const n = npcAt(nx, ny);
  if (n) return talk(n);
  const c = tile(nx, ny);
  if (RIDES[c]) { startRide(c, nx, ny); return beep(523, 0.12, 'triangle'); }
  if (c === 'C') return chest();
  if (c === 'G') return hanger(nx, ny);
  if (c === 'ł') return bed(nx, tile(nx, ny - 1) === 'ł' ? ny - 1 : ny);
  if (SHELVES[c]) return shelf(c);
  if (STOCK[c]) return stock(c);
  if (WASH[c]) return wash(WASH[c], tile(nx - 1, ny) === c ? nx - 1 : nx, ny); // wanna: lewy kafelek
  if (TOWELS[c]) return towel(c, nx, ny);
  if (c === SINK) return teeth(nx, ny);
  if (c === '!') return phone();
  if (WARN[c]) return warn(WARN[c]);
  if (c === 'ó') return car();
  if (c === BEACH.kiosk) return iceShop();
  if (c === 'ź') return fort();
  if (c === LUNCH.tile && S.map === LUNCH.map) return lunch(nx, ny);
  if (c === SCHOOL.table) return paint(nx, ny);
  if (c === SCHOOL.cot) return nap(nx, ny);
  if (c === XMAS.tree) return tree();
  if (c === XMAS.table || (c === 'h' && S.map === XMAS.home && nx === XMAS.seat[0] && ny === XMAS.seat[1])) return supper();
  if (c === XMAS.pile) return snowPile();
  if (TOUCH[c]) return look(TOUCH[c]);
  const door = doorAt(nx, ny);
  if (door?.day && S.night) return nightStay();
  if (door?.pack && !S.pack) return forgotPack();
  if (door?.warm && !S.warm) return dressUp();
  if (walkable(nx, ny)) {
    petFollow(d);
    S.tx = nx; S.ty = ny; S.moving = true; S.t = 0;
  }
}
