// Proste dźwięki 8-bit (Web Audio). Uruchamiają się po pierwszym dotknięciu.
let AC = null;

// Wspólny kontekst dźwięku dla efektów i muzyki (js/music.js).
// Przeglądarka pozwala go włączyć dopiero po kliknięciu albo naciśnięciu klawisza.
export function audioCtx() {
  AC = AC || new (window.AudioContext || window.webkitAudioContext)();
  if (AC.state === 'suspended') AC.resume()?.catch?.(() => { /* jeszcze bez kliknięcia */ });
  return AC;
}

// Jeden dźwięk: wysokość (Hz), początek (sekundy od teraz), długość, rodzaj fali, głośność.
function tone(freq, at = 0, dur = 0.12, type = 'square', vol = 0.06) {
  try {
    audioCtx();
    const t0 = AC.currentTime + at;
    const o = AC.createOscillator(), g = AC.createGain();
    o.type = type;
    o.frequency.value = freq;
    g.gain.setValueAtTime(vol, t0);
    g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
    o.connect(g).connect(AC.destination);
    o.start(t0);
    o.stop(t0 + dur);
  } catch (e) { /* brak dźwięku */ }
}

export function beep(freq, dur = 0.12, type = 'square') {
  tone(freq, 0, dur, type);
}

export function jingle() {
  [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => beep(f, 0.15), i * 110));
}

// Fanfara, kiedy Helenka podnosi gwiazdkę nad głowę:
// szybko w górę, długi akord i na koniec iskierki.
export function fanfare() {
  [698, 880, 1047].forEach((f, i) => tone(f, i * 0.08, 0.1));
  tone(1397, 0.26, 0.75);
  tone(880, 0.26, 0.75, 'triangle', 0.08);
  tone(698, 0.26, 0.75, 'triangle', 0.08);
  [2093, 1760, 2637, 2093].forEach((f, i) => tone(f, 0.95 + i * 0.07, 0.12, 'triangle', 0.035));
}

// Telefon w korytarzu: drrryń, drrryń – dwa krótkie dzwonki.
export function ring() {
  for (let i = 0; i < 16; i++) tone(i % 2 ? 1568 : 1318, (i < 8 ? 0 : 0.55) + (i % 8) * 0.05, 0.05, 'square', 0.025);
}

// Silnik Opelka: brum, brum.
export function engine() {
  [0, 0.22, 0.44].forEach((t, i) => tone(98 + i * 14, t, 0.2, 'sawtooth', 0.04));
}

// Klakson Opelka na miejscu: tit, tit!
export function honk() {
  [0, 0.2].forEach(t => { tone(392, t, 0.13, 'square', 0.05); tone(494, t, 0.13, 'square', 0.04); });
}
