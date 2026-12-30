/**
 * Returns a generator of numbers in [0, 1) using the mulberry32 algorithm.
 * Math.random is not used because it cannot be seeded, and the sample data has
 * to be identical on every run.
 */
export function createRandom(seed: number): () => number {
  let state = seed >>> 0

  return () => {
    state = (state + 0x6d2b79f5) >>> 0
    let t = state
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 2 ** 32
  }
}

export function pick<T>(random: () => number, items: readonly [T, ...T[]]): T {
  // The fallback is never reached; it satisfies noUncheckedIndexedAccess.
  return items[Math.floor(random() * items.length)] ?? items[0]
}
