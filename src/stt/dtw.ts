function dist(a: number[], b: number[]): number {
  let sum = 0
  for (let i = 0; i < a.length; i++) {
    const d = a[i] - b[i]
    sum += d * d
  }
  return Math.sqrt(sum)
}

/**
 * Dynamic Time Warping klasik antara dua deret vektor fitur.
 * Mengembalikan jarak yang dinormalisasi panjang lintasan — makin kecil
 * makin mirip. Deret kosong → Infinity.
 */
export function dtwDistance(seqA: number[][], seqB: number[][]): number {
  const n = seqA.length
  const m = seqB.length
  if (n === 0 || m === 0) return Infinity

  const INF = Number.POSITIVE_INFINITY
  let prev = new Float64Array(m + 1).fill(INF)
  let curr = new Float64Array(m + 1)
  prev[0] = 0

  for (let i = 1; i <= n; i++) {
    curr.fill(INF)
    for (let j = 1; j <= m; j++) {
      const cost = dist(seqA[i - 1], seqB[j - 1])
      curr[j] = cost + Math.min(prev[j], curr[j - 1], prev[j - 1])
    }
    ;[prev, curr] = [curr, prev]
  }
  return prev[m] / (n + m)
}
