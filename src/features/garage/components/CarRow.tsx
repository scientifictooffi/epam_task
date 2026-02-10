import type { Car } from '../../../types'
import type { CarRaceState } from '../../../store/raceSlice'
import CarControls from './CarControls'
import CarTrack from './CarTrack'

type CarRowProps = {
  car: Car
  race?: CarRaceState
  controlsDisabled?: boolean
  startDisabled?: boolean
  stopDisabled?: boolean
  onSelect: (car: Car) => void
  onDelete: (id: number) => void
  onStart: (car: Car) => void
  onStop: (id: number) => void
}

const CarRow = ({
  car,
  race,
  controlsDisabled = false,
  startDisabled = false,
  stopDisabled = false,
  onSelect,
  onDelete,
  onStart,
  onStop,
}: CarRowProps) => {
  const status = race?.status ?? 'idle'
  const durationMs = race?.durationMs ?? 0

  const handleSelect = () => {
    onSelect(car)
  }

  const handleDelete = () => {
    onDelete(car.id)
  }

  return (
    <article className="car-row">
      <CarControls
        status={status}
        controlsDisabled={controlsDisabled}
        startDisabled={startDisabled}
        stopDisabled={stopDisabled}
        onSelect={handleSelect}
        onDelete={handleDelete}
        onStart={() => onStart(car)}
        onStop={() => onStop(car.id)}
      />
      <div className="car-row__info">
        <div className="car-row__name">{car.name}</div>
        <CarTrack color={car.color} status={status} durationMs={durationMs} />
      </div>
    </article>
  )
}

export default CarRow
