const CHUNK = 200_000

function work() {
  let total = 0
  for (let i = 1; i <= CHUNK; i++) total += Math.sqrt(i)
  return total
}

// Jeda di antara potongan kerja agar tampilan dan tombol Hentikan tetap responsif.
export async function runCpuBenchmark(
  seconds: number,
  shouldStop: () => boolean,
  onProgress: (percent: number) => void,
) {
  const start = performance.now()
  let operations = 0
  let busyMs = 0

  while (performance.now() - start < seconds * 1000) {
    if (shouldStop()) return null

    const chunkStart = performance.now()
    while (performance.now() - chunkStart < 40) {
      work()
      operations += CHUNK
    }
    busyMs += performance.now() - chunkStart

    onProgress(Math.min(100, (performance.now() - start) / (seconds * 10)))
    await new Promise((resolve) => setTimeout(resolve, 0))
  }

  return operations / busyMs / 1000 // juta operasi per detik
}