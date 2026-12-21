import { BAND_LOADS, type BandColor, type BandLoad } from '../data/bands'

export const SLOT_COUNT = 6
export const PAIR_ORDER: BandColor[] = ['white', 'green', 'black']

export const PAIR_KG = Object.fromEntries(
  PAIR_ORDER.map((c) => [c, BAND_LOADS.find((b) => b.colors.length === 1 && b.colors[0] === c)?.kg ?? 0]),
) as Record<BandColor, number>

export const PAIR_LABEL: Record<BandColor, string> = { white: 'White', green: 'Green', black: 'Black' }

export type Slot = BandColor | null

// Each colour is a pair of tubes, so it fills two of the six attachment slots.
export function slotsFor(colors: BandColor[]): Slot[] {
  const sorted = [...colors].sort((a, b) => PAIR_ORDER.indexOf(a) - PAIR_ORDER.indexOf(b))
  const slots: Slot[] = sorted.flatMap((c) => [c, c])
  while (slots.length < SLOT_COUNT) slots.push(null)
  return slots.slice(0, SLOT_COUNT)
}

export function kgFor(colors: BandColor[]): number {
  return colors.reduce((sum, c) => sum + PAIR_KG[c], 0)
}

export function loadForColors(colors: BandColor[]): BandLoad | undefined {
  const key = [...new Set(colors)].sort().join()
  return BAND_LOADS.find((b) => [...b.colors].sort().join() === key)
}

export interface UpgradeLoad {
  id: string
  label: string
  kg: number
  colors: BandColor[]
}

// Reference only: combinations that need two extra black pairs, topping out at six black tubes.
const upgrade = (id: string, label: string, colors: BandColor[]): UpgradeLoad => ({
  id,
  label,
  colors,
  kg: kgFor(colors),
})

export const UPGRADE_LOADS: UpgradeLoad[] = [
  upgrade('black-x2', '2x Black', ['black', 'black']),
  upgrade('white-black-x2', 'White + 2x Black', ['white', 'black', 'black']),
  upgrade('green-black-x2', 'Green + 2x Black', ['green', 'black', 'black']),
  upgrade('black-x3', '3x Black', ['black', 'black', 'black']),
]
