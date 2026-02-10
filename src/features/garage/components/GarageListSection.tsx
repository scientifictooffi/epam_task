import CarList from './CarList'
import Pagination from '../../../components/Pagination'
import { GARAGE_PAGE_SIZE } from '../../../constants/pagination'
import type { Car } from '../../../types'
import type { CarRaceState } from '../../../store/raceSlice'

type GarageListSectionProps = {
  cars: Car[]
  total: number
  page: number
  isLoading: boolean
  disableControls: boolean
  startDisabled: boolean
  stopDisabled: boolean
  raceMap: Record<number, CarRaceState | undefined>
  onSelect: (car: Car) => void
  onDelete: (id: number) => void
  onStart: (car: Car) => void
  onStop: (id: number) => void
  onPageChange: (page: number) => void
}

const GarageListSection = ({
  cars,
  total,
  page,
  isLoading,
  disableControls,
  startDisabled,
  stopDisabled,
  raceMap,
  onSelect,
  onDelete,
  onStart,
  onStop,
  onPageChange,
}: GarageListSectionProps) => (
  <div className="garage-list">
    <h2 className="garage-list__title">Cars</h2>
    {isLoading ? (
      <p className="page__hint">Loading cars...</p>
    ) : (
      <>
        {total === 0 ? (
          <p className="page__hint">No cars yet.</p>
        ) : (
          <CarList
            cars={cars}
            raceMap={raceMap}
            controlsDisabled={disableControls}
            startDisabled={startDisabled}
            stopDisabled={stopDisabled}
            onSelect={onSelect}
            onDelete={onDelete}
            onStart={onStart}
            onStop={onStop}
          />
        )}
        <Pagination
          page={page}
          total={total}
          pageSize={GARAGE_PAGE_SIZE}
          onPageChange={onPageChange}
          disabled={disableControls}
        />
      </>
    )}
  </div>
)

export default GarageListSection
