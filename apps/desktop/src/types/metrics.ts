// Kontrak data dengan backend Rust. Sepakati dengan teman sebelum diubah.
export interface Snapshot {
  time: number
  cpu: number        // persen
  cores: number[]    // persen per core
  ram: number
  gpu: number
  disk: number
  netDown: number    // MB/s
  netUp: number
  uptime: number     // detik
  processes: number
}