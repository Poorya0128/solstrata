// SOLSTRATA deterministic math primitives (offline ES module, zero dependencies).
export function clamp(v, lo, hi) { return v < lo ? lo : v > hi ? hi : v; }
export function smoothstep(e0, e1, x) { const t = clamp((x - e0) / (e1 - e0), 0, 1); return t * t * (3 - 2 * t); }
export function hash2D(x, z) {
  let h = Math.imul((x | 0) ^ 0x9e3779b9, 0x27d4eb2d) ^ Math.imul((z | 0) + 0x165667b1, 0x85ebca6b);
  h = Math.imul(h ^ (h >>> 15), 0x2c1b3c6d); h = Math.imul(h ^ (h >>> 12), 0x297a2d39); h ^= h >>> 15;
  return (h >>> 0) / 4294967296;
}
const fade = (t) => t * t * t * (t * (t * 6 - 15) + 10);
export function valueNoise2D(x, z) {
  const ix = Math.floor(x), iz = Math.floor(z), ux = fade(x - ix), uz = fade(z - iz);
  const a = hash2D(ix, iz), b = hash2D(ix + 1, iz), c = hash2D(ix, iz + 1), d = hash2D(ix + 1, iz + 1);
  const top = a + (b - a) * ux, bot = c + (d - c) * ux;
  return top + (bot - top) * uz;
}
export function fbm2D(x, z, octaves = 4) {
  const n = Math.max(1, octaves | 0);
  let sum = 0, amp = 0.5, norm = 0, fx = x, fz = z;
  for (let i = 0; i < n; i++) { sum += amp * valueNoise2D(fx, fz); norm += amp; amp *= 0.5; fx = fx * 2.03 + 11.7; fz = fz * 2.03 - 7.3; }
  return sum / norm;
}
// Mulberry32 stream: next() in [0,1) plus range/int/pick/chance/sign helpers.
export function createSeededStream(seed = 1) {
  let a = (seed >>> 0) || 0x9e3779b9;
  const next = () => {
    a = (a + 0x6d2b79f5) >>> 0; let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  next.range = (lo, hi) => lo + (hi - lo) * next();
  next.int = (lo, hiExclusive) => Math.floor(lo + (hiExclusive - lo) * next());
  next.pick = (list) => list[Math.floor(next() * list.length)];
  next.chance = (p) => next() < p;
  next.sign = () => (next() < 0.5 ? -1 : 1);
  return next;
}
