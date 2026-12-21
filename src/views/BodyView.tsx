import CharacterHUD from '../components/hud/CharacterHUD'
import { tapHaptic } from '../lib/haptics'
import { hrefFor, navigate } from '../lib/router'
import type { BodyRegion } from '../utils/recovery'

export default function BodyView() {
  const openMuscle = (region: BodyRegion) => {
    tapHaptic()
    navigate(hrefFor.exercises(region))
  }

  return (
    <div className="os-stage relative h-full">
      <h1 className="sr-only">Body</h1>
      <div className="os-stage-layer absolute inset-0 flex items-center justify-center px-3 pb-4 pt-2">
        <CharacterHUD onSelect={openMuscle} />
      </div>
    </div>
  )
}
