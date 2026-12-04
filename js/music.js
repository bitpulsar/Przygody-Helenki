// Muzyka w tle: utwór zależy od mapy (js/data/music.js).
// Co klatkę głośność każdego utworu płynnie zbliża się do docelowej, więc tak samo działa
// zmiana mapy, wyłączenie muzyki i przyciszenie na czas fanfary przy gwiazdce.
// Muzyka idzie przez Web Audio: na iPadzie i iPhonie zwykła głośność odtwarzacza nie działa.
import { G } from './state.js';
import { MUSIC_KEY } from './config.js';
import { TRACKS, MAP_MUSIC, MUSIC_VOLUME, MUSIC_FADE } from './data/music.js';
import { audioCtx } from './audio.js';

const P = {};          // odtwarzacze: utwór → { el, gain, v (głośność), busy (czeka na start) }
let started = false;   // muzyka rusza dopiero po „GOTOWE – GRAMY!”
let unlocked = false;  // utwory odblokowane kliknięciem (wymóg przeglądarek)
let duckT = 0;         // ile sekund jeszcze muzyka jest przyciszona
export let musicOn = loadOn();

function loadOn() {
  try { return localStorage.getItem(MUSIC_KEY) !== 'off'; } catch (e) { return true; }
}

function player(id) {
  if (P[id]) return P[id];
  const el = new Audio(encodeURI(TRACKS[id]));
  el.loop = true;
  let gain = null;
  try {
    const AC = audioCtx();
    gain = AC.createGain();
    gain.gain.value = 0;
    AC.createMediaElementSource(el).connect(gain).connect(AC.destination);
  } catch (e) { el.volume = 0; } // bez Web Audio: zwykła głośność odtwarzacza
  return (P[id] = { el, gain, v: 0, busy: false });
}

function setVol(p, v) {
  if (p.gain) p.gain.gain.value = v; else p.el.volume = v;
}

function play(p) {
  p.busy = true;
  p.el.play().then(() => { p.busy = false; }, () => setTimeout(() => { p.busy = false; }, 1000));
}

// Przeglądarki pozwalają włączyć dźwięk tylko w odpowiedzi na kliknięcie.
// Wtedy uruchamiamy po cichu wszystkie utwory, żeby później mogły grać po zmianie mapy.
function unlock() {
  if (unlocked || !musicOn) return;
  unlocked = true;
  for (const id of Object.keys(TRACKS)) play(player(id));
  tickMusic(0);
}

// Wywoływane po kliknięciu „GOTOWE – GRAMY!”.
export function startMusic() {
  started = true;
  unlock();
  tickMusic(0);
}

// Przycisk muzyki. Zwraca, czy muzyka jest teraz włączona.
export function toggleMusic() {
  musicOn = !musicOn;
  try { localStorage.setItem(MUSIC_KEY, musicOn ? 'on' : 'off'); } catch (e) { /* ignoruj */ }
  unlock();
  tickMusic(0);
  return musicOn;
}

// Przycisz muzykę na chwilę (np. kiedy gra fanfara).
export function duckMusic(sec) {
  duckT = Math.max(duckT, sec);
}

// Co klatkę (js/main.js).
export function tickMusic(dt) {
  if (!started) return;
  duckT = Math.max(0, duckT - dt);
  const want = musicOn && !document.hidden && TRACKS[MAP_MUSIC[G.S.map]] ? MAP_MUSIC[G.S.map] : null;
  if (want) player(want);
  // przyciszanie jest szybkie, powrót i zmiana utworu – łagodne
  const step = dt * MUSIC_VOLUME / (duckT > 0 ? 0.15 : MUSIC_FADE);
  for (const [id, p] of Object.entries(P)) {
    const target = id === want ? MUSIC_VOLUME * (duckT > 0 ? 0.3 : 1) : 0;
    p.v += Math.max(-step, Math.min(step, target - p.v));
    setVol(p, p.v);
    if (target > 0 && p.el.paused && !p.busy) play(p);
    if (target === 0 && p.v <= 0 && !p.el.paused) p.el.pause();
  }
}

// Karta w tle: muzyka milknie od razu, a po powrocie wraca łagodnie.
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) return;
  for (const p of Object.values(P)) { p.el.pause(); p.v = 0; setVol(p, 0); }
});
