// Writes the PWA icons to public/icons using only Node built-ins.
import { deflateSync } from 'node:zlib'
import { mkdirSync, writeFileSync } from 'node:fs'

const BG = [10, 10, 10]
const FG = [163, 230, 53]

const crcTable = Array.from({ length: 256 }, (_, n) => {
  let c = n
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
  return c >>> 0
})

function crc32(buf) {
  let c = 0xffffffff
  for (const b of buf) c = crcTable[(c ^ b) & 0xff] ^ (c >>> 8)
  return (c ^ 0xffffffff) >>> 0
}

function chunk(type, data) {
  const len = Buffer.alloc(4)
  len.writeUInt32BE(data.length)
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data])
  const crc = Buffer.alloc(4)
  crc.writeUInt32BE(crc32(body))
  return Buffer.concat([len, body, crc])
}

// Ring (the band) crossed by a horizontal bar, in unit coordinates centred at 0.5.
function inside(x, y, scale) {
  const dx = (x - 0.5) / scale
  const dy = (y - 0.5) / scale
  const r = Math.hypot(dx, dy)
  const ring = r > 0.24 && r < 0.31
  const bar = Math.abs(dy) < 0.045 && Math.abs(dx) < 0.36
  return ring || bar
}

function png(size, scale) {
  const ss = 4
  const rows = []
  for (let y = 0; y < size; y++) {
    const row = Buffer.alloc(1 + size * 3)
    for (let x = 0; x < size; x++) {
      let hits = 0
      for (let sy = 0; sy < ss; sy++)
        for (let sx = 0; sx < ss; sx++)
          if (inside((x + (sx + 0.5) / ss) / size, (y + (sy + 0.5) / ss) / size, scale)) hits++
      const a = hits / (ss * ss)
      for (let c = 0; c < 3; c++) row[1 + x * 3 + c] = Math.round(BG[c] + (FG[c] - BG[c]) * a)
    }
    rows.push(row)
  }
  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(size, 0)
  ihdr.writeUInt32BE(size, 4)
  ihdr[8] = 8
  ihdr[9] = 2
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(Buffer.concat(rows))),
    chunk('IEND', Buffer.alloc(0)),
  ])
}

mkdirSync('public/icons', { recursive: true })
writeFileSync('public/icons/icon-192.png', png(192, 1.2))
writeFileSync('public/icons/icon-512.png', png(512, 1.2))
writeFileSync('public/icons/icon-maskable-512.png', png(512, 1))
writeFileSync('public/icons/apple-touch-icon.png', png(180, 1.1))
console.log('Icons written to public/icons')
