/**
 * Seeded pseudo-random number generator (Mulberry32)
 * Ensures consistent star/particle positions across renders.
 */
export function createSeededRandom(seed = 42) {
  let s = seed;
  return function () {
    s |= 0;
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function randomBetween(min, max, rng = Math.random) {
  return min + rng() * (max - min);
}

export function randomInt(min, max, rng = Math.random) {
  return Math.floor(randomBetween(min, max + 1, rng));
}
