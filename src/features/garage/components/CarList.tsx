import type { Car } from '../../../types'
import type { CarRaceState } from '../../../store/raceSlice'
import CarRow from './CarRow'

type CarListProps = {
  cars: Car[]
  raceMap: Record<number, CarRaceState | undefined>
  controlsDisabled?: boolean
  startDisabled?: boolean
  stopDisabled?: boolean
  onSelect: (car: Car) => void
  onDelete: (id: number) => void
  onStart: (car: Car) => void
  onStop: (id: number) => void
}

const CarList = ({
  cars,
  raceMap,
  controlsDisabled = false,
  startDisabled = false,
  stopDisabled = false,
  onSelect,
  onDelete,
  onStart,
  onStop,
}: CarListProps) => (
  <div className="car-list">
    {cars.map((car) => (
      <CarRow
        key={car.id}
        car={car}
        race={raceMap[car.id]}
        controlsDisabled={controlsDisabled}
        startDisabled={startDisabled}
        stopDisabled={stopDisabled}
        onSelect={onSelect}
        onDelete={onDelete}
        onStart={onStart}
        onStop={onStop}
      />
    ))}
  </div>
)

export default CarList
