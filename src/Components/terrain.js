// The background surface. The same formula runs here and in the shader below,
// so points roll on exactly the shape that is drawn.
export const WELL = 0.9

// Colour sets. `ground` runs from the lowest part of the surface to the highest,
// and `card` tints the coloured cards to match. Change PALETTE to switch.
export const PALETTES = {
  sage: { ground: ['#9fcfbe', '#c3e3d6', '#d9ece4', '#f7d3d1'], card: '#fbdedb' },
  blush: { ground: ['#e9b9c9', '#f6cfd3', '#fbe3dc', '#fdf3ec'], card: '#dcefe6' },
  dusk: { ground: ['#b9b5e6', '#d6cdf0', '#f0dcea', '#fbeeea'], card: '#dcefe6' },
}
export const PALETTE = 'sage'

export function height(x, y, t, m) {
  const h =
    Math.sin(1.7 * x + 0.6 * Math.sin(1.3 * y + t * 0.5) + t * 0.3) +
    Math.sin(2.3 * y - 0.8 * Math.sin(1.1 * x - t * 0.4) + t * 0.2) +
    0.6 * Math.sin(1.9 * (x + y) + t * 0.35)
  const d = (x - m.x) ** 2 + (y - m.y) ** 2
  return h - WELL * m.on * Math.exp(-d * 9)
}

export function slope(x, y, t, m) {
  const e = 0.004
  return [
    (height(x + e, y, t, m) - height(x - e, y, t, m)) / (2 * e),
    (height(x, y + e, t, m) - height(x, y - e, t, m)) / (2 * e),
  ]
}

export const vertex = `#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }`

export const fragment = `#version 300 es
precision highp float;
uniform vec2 size;
uniform float t, scroll;
uniform vec3 mouse;
uniform vec3 stops[4]; // linear light, so blends stay clean
out vec4 color;

void main() {
  vec2 p = vec2(gl_FragCoord.x, size.y - gl_FragCoord.y) / size.y;
  p.y += scroll;
  float h = sin(1.7 * p.x + 0.6 * sin(1.3 * p.y + t * 0.5) + t * 0.3)
          + sin(2.3 * p.y - 0.8 * sin(1.1 * p.x - t * 0.4) + t * 0.2)
          + 0.6 * sin(1.9 * (p.x + p.y) + t * 0.35);
  vec2 d = p - mouse.xy;
  h -= ${WELL} * mouse.z * exp(-dot(d, d) * 9.0);

  vec3 c = mix(stops[0], stops[1], smoothstep(-2.4, -0.7, h));
  c = mix(c, stops[2], smoothstep(-1.1, 0.8, h));
  c = mix(c, stops[3], smoothstep(0.4, 2.2, h));
  c = pow(c, vec3(1.0 / 2.2));

  float v = h * 4.5;
  float line = abs(fract(v - 0.5) - 0.5) / fwidth(v);
  c = mix(c, vec3(0.082, 0.302, 0.204), 0.13 * (1.0 - smoothstep(0.4, 1.5, line)));
  color = vec4(c, 1.0);
}`
