// The moving surface behind the page: smooth hills that drift with time.
export function height(x, y, t, m) {
  const h =
    Math.sin(1.7 * x + 0.6 * Math.sin(1.3 * y + t * 0.5) + t * 0.3) +
    Math.sin(2.3 * y - 0.8 * Math.sin(1.1 * x - t * 0.4) + t * 0.2) +
    0.6 * Math.sin(1.9 * (x + y) + t * 0.35)
  const d = (x - m.x) ** 2 + (y - m.y) ** 2
  return h - 0.9 * m.on * Math.exp(-d * 9) // a soft dip under the cursor
}

// Colour sets. `ground` runs from the lowest part of the surface to the highest,
// and `card` tints the coloured cards to match. Change PALETTE to switch.
export const PALETTES = {
  sage: { ground: ['#9fcfbe', '#c3e3d6', '#d9ece4', '#f7d3d1'], card: '#fbdedb' },
  blush: { ground: ['#e9b9c9', '#f6cfd3', '#fbe3dc', '#fdf3ec'], card: '#dcefe6' },
  dusk: { ground: ['#b9b5e6', '#d6cdf0', '#f0dcea', '#fbeeea'], card: '#dcefe6' },
}
export const PALETTE = 'sage'

const LOW = -3.6
const HIGH = 2.7
const STEPS = 512

const smooth = (a, b, v) => {
  const k = Math.min(1, Math.max(0, (v - a) / (b - a)))
  return k * k * (3 - 2 * k)
}

// A lookup table from height to colour, blended in linear light so mixes stay clean.
export function colourTable(ground) {
  const stops = ground.map((hex) => [1, 3, 5].map((i) => (parseInt(hex.slice(i, i + 2), 16) / 255) ** 2.2))
  const table = new Uint8ClampedArray(STEPS * 3)
  for (let i = 0; i < STEPS; i++) {
    const h = LOW + ((HIGH - LOW) * i) / (STEPS - 1)
    const mix = [smooth(-2.4, -0.7, h), smooth(-1.1, 0.8, h), smooth(0.4, 2.2, h)]
    for (let c = 0; c < 3; c++) {
      let v = stops[0][c]
      mix.forEach((k, s) => { v += (stops[s + 1][c] - v) * k })
      table[i * 3 + c] = 255 * v ** (1 / 2.2)
    }
  }
  return table
}

export const tableIndex = (h) =>
  Math.min(STEPS - 1, Math.max(0, Math.round(((h - LOW) / (HIGH - LOW)) * (STEPS - 1)))) * 3
