// Rysowanie kafelków map (kod zamiast plików graficznych).
import { G, tile } from './state.js';

const hash = (x, y) => (x * 73 + y * 151 + x * y * 7) % 11;

export function drawTile(cx, c, x, y, X, Y) {
  const R = (col, a, b, w, h) => { cx.fillStyle = col; cx.fillRect(a, b, w, h); };
  const grass = () => {
    R('#5dbb63', X, Y, 16, 16);
    const h = hash(x, y);
    R('#4ea457', X + h, Y + ((h * 3) % 13), 2, 1);
    R('#78cf72', X + ((h * 5) % 14), Y + ((h * 7) % 14), 1, 2);
  };
  const floor = () => { R('#d39a62', X, Y, 16, 16); };
  const below = tile(x, y + 1);

  switch (c) {
    case '.': case 'D':
      floor(); R('#c08752', X, Y + (y % 2 ? 5 : 11), 16, 1); R('#c08752', X + ((x * 5) % 16), Y, 1, 16);
      if (c === 'D') { R('#7a4a2a', X + 2, Y, 12, 16); R('#ffd23f', X + 11, Y + 8, 2, 2); }
      break;
    case 'r': floor(); R('#9b5de5', X + 1, Y, 14, 16); R('#c39bf2', X + 3, Y + (y % 2 ? 2 : 6), 10, 2); break;
    case 'W':
      if (below === 'W' || below === '#') { R('#5b3a5e', X, Y, 16, 16); R('#6c4870', X, Y, 16, 2); }
      else { R('#f1dcc0', X, Y, 16, 16); R('#e2c6a4', X, Y + 12, 16, 4); R('#5b3a5e', X, Y, 16, 3); }
      break;
    case 'k': floor(); R('#c7ccd6', X, Y, 16, 11); R('#9aa1ad', X, Y + 11, 16, 3); R('#7a808a', X + 5, Y + 3, 6, 4); break;
    case 't': floor(); R('#8b5a34', X + 1, Y + 1, 14, 14); R('#a46c40', X + 1, Y + 1, 14, 3); break;
    case 's': floor(); R('#3b6fd8', X, Y + 2, 16, 12); R('#5d8cf0', X, Y + 2, 16, 4); break;
    case 'b':
      floor(); R('#fff', X + 1, Y + 1, 14, 14);
      if (y === 1) R('#ff8fc3', X + 1, Y + 8, 14, 8); else R('#ff8fc3', X + 1, Y, 14, 15);
      break;
    case 'P': floor(); R('#b5653a', X + 4, Y + 10, 8, 6); R('#3fae5a', X + 2, Y + 1, 12, 10); R('#5fd07a', X + 4, Y + 2, 4, 4); break;
    case 'L': floor(); R('#e5484d', X + 1, Y + 3, 14, 12); R('#ffd23f', X + 1, Y + 3, 14, 3); R('#3b82f6', X + 5, Y + 8, 6, 4); break;
    case 'g': grass(); break;
    case 'F': grass(); R('#fff6', X + 4, Y + 5, 2, 2); R('#ffd23f', X + 10, Y + 9, 2, 2); R('#ff7eb6', X + 6, Y + 11, 2, 2); break;
    case 'T': grass(); R('#7a4a2a', X + 6, Y + 10, 4, 6); R('#2f7d43', X + 1, Y + 1, 14, 11); R('#3f9a53', X + 3, Y + 2, 8, 5); R('#256836', X + 1, Y + 9, 14, 3); break;
    case 'H':
      if (below === 'H' || below === 'd') { R('#c8423e', X, Y, 16, 16); R('#a8322f', X, Y + (y % 2 ? 4 : 10), 16, 2); }
      else { R('#f6e7cf', X, Y, 16, 16); R('#8fd3ff', X + 4, Y + 4, 8, 7); R('#5a3a2a', X + 4, Y + 4, 8, 1); }
      break;
    case 'd': R('#f6e7cf', X, Y, 16, 16); R('#7a4a2a', X + 3, Y + 2, 10, 14); R('#ffd23f', X + 10, Y + 9, 2, 2); break;
    case 'p': R('#e8cf9c', X, Y, 16, 16); R('#d7bb85', X + (hash(x, y) % 12), Y + 5, 3, 2); break;
    case 'f': grass(); R('#fff1d6', X, Y + 5, 16, 2); R('#fff1d6', X, Y + 10, 16, 2); R('#fff1d6', X + 2, Y + 2, 3, 13); R('#fff1d6', X + 11, Y + 2, 3, 13); break;
    case 'w': {
      R('#3fa4e8', X, Y, 16, 16);
      const k = (Math.floor(G.clock * 2) + x + y) % 4;
      R('#9fd8ff', X + 2 + k * 2, Y + 4 + (k % 2) * 6, 4, 1);
      break;
    }
    case 'S': R('#f3d98b', X, Y, 16, 16); R('#e2c470', X + (hash(x, y) % 10) + 2, Y + 6, 2, 2); break;
    case 'B': grass(); R('#8b5a34', X + 1, Y + 5, 14, 3); R('#8b5a34', X + 1, Y + 9, 14, 3); R('#5a3a22', X + 2, Y + 12, 2, 4); R('#5a3a22', X + 12, Y + 12, 2, 4); break;
    case 'C':
      grass(); R('#7a4a2a', X + 1, Y + 6, 14, 9); R('#a46c40', X + 1, Y + 6, 14, 2); R('#ffd23f', X + 1, Y + 10, 14, 1);
      if (G.S.open) { R('#3a2412', X + 2, Y + 3, 12, 4); R('#a46c40', X + 1, Y + 1, 14, 3); }
      else { R('#8b5a34', X + 1, Y + 3, 14, 4); R('#ffd23f', X + 7, Y + 7, 2, 3); }
      break;
    case 'E': // przejście na sąsiednią mapę: ścieżka ze strzałką
      R('#e8cf9c', X, Y, 16, 16); R('#c9a86a', X + 5, Y + 7, 6, 2);
      if (x === 0) { R('#c9a86a', X + 5, Y + 5, 2, 6); } else { R('#c9a86a', X + 9, Y + 5, 2, 6); }
      break;
    case 'Z': // zjeżdżalnia 2×2: lewa kolumna to drabinka, prawa to ślizg
      grass();
      if (x % 2 === 0) { R('#e5484d', X + 3, Y, 2, 16); R('#e5484d', X + 11, Y, 2, 16); for (let i = 2; i < 16; i += 4) R('#ffd23f', X + 3, Y + i, 10, 2); }
      else { R('#3b82f6', X, Y + (y % 2 ? 0 : 2), 10, 14); R('#7fb2ff', X + 2, Y + (y % 2 ? 0 : 2), 2, 14); }
      break;
    case 'X': // huśtawki: belka u góry, siedziska u dołu
      grass();
      if (tile(x, y - 1) !== 'X') { R('#8b5a34', X, Y + 2, 16, 3); R('#5a3a22', X + 7, Y + 5, 1, 11); }
      else { R('#5a3a22', X + 7, Y, 1, 8); R('#ff7eb6', X + 4, Y + 8, 7, 2); }
      if (tile(x - 1, y) !== 'X' || tile(x + 1, y) !== 'X') R('#6b4226', tile(x - 1, y) !== 'X' ? X : X + 14, Y + 2, 2, 14);
      break;
    case 'K': { // karuzela 2×2
      grass();
      const ox = tile(x - 1, y) === 'K' ? -16 : 0, oy = tile(x, y - 1) === 'K' ? -16 : 0;
      cx.save(); cx.beginPath(); cx.rect(X, Y, 16, 16); cx.clip();
      cx.fillStyle = '#9b5de5'; cx.beginPath(); cx.arc(X + ox + 16, Y + oy + 16, 14, 0, Math.PI * 2); cx.fill();
      cx.fillStyle = '#ffd23f'; cx.beginPath(); cx.arc(X + ox + 16, Y + oy + 16, 9, 0, Math.PI * 2); cx.fill();
      cx.fillStyle = '#e5484d'; cx.fillRect(X + ox + 15, Y + oy + 4, 2, 24); cx.fillRect(X + ox + 4, Y + oy + 15, 24, 2);
      cx.restore();
      break;
    }
    default: R('#000', X, Y, 16, 16);
  }
}
