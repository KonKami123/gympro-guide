export type BandColor = 'white' | 'green' | 'black'

export interface BandLoad {
  id: string
  label: string
  kg: number
  colors: BandColor[]
}

export const BAND_LOADS: BandLoad[] = [
  { id: 'white', label: 'White', kg: 20, colors: ['white'] },
  { id: 'green', label: 'Green', kg: 30, colors: ['green'] },
  { id: 'black', label: 'Black', kg: 40, colors: ['black'] },
  { id: 'white-green', label: 'White+Green', kg: 50, colors: ['white', 'green'] },
  { id: 'white-black', label: 'White+Black', kg: 60, colors: ['white', 'black'] },
  { id: 'green-black', label: 'Green+Black', kg: 70, colors: ['green', 'black'] },
  { id: 'all', label: 'All Bands', kg: 90, colors: ['white', 'green', 'black'] },
]

export const BAND_BY_ID: Record<string, BandLoad> = Object.fromEntries(
  BAND_LOADS.map((b) => [b.id, b]),
)
