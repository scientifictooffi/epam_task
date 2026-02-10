import GarageHeader from './GarageHeader'
import GarageForms from './GarageForms'
import RacePanel from './RacePanel'
import GarageListSection from './GarageListSection'
import type { Car } from '../../../types'
import type { CarRaceState } from '../../../store/raceSlice'

type GarageLayoutProps = {
  total: number
  winner: { name: string; time: number } | null
  createForm: {
    title: string
    name: string
    color: string
    submitLabel: string
    disabled: boolean
    submitDisabled: boolean
    error: string | null
    maxLength: number
    onNameChange: (value: string) => void
    onColorChange: (value: string) => void
    onSubmit: () => void
  }
  editForm: {
    title: string
    name: string
    color: string
    submitLabel: string
    disabled: boolean
    submitDisabled: boolean
    error: string | null
    maxLength: number
    onNameChange: (value: string) => void
    onColorChange: (value: string) => void
    onSubmit: () => void
  }
  randomCount: number
  cars: Car[]
  totalCars: number
  page: number
  isLoading: boolean
  disableControls: boolean
  startDisabled: boolean
  stopDisabled: boolean
  raceMap: Record<number, CarRaceState | undefined>
  disableRace: boolean
  disableReset: boolean
  disableGenerate: boolean
  onRace: () => void
  onReset: () => void
  onGenerate: () => void
  onSelect: (car: Car) => void
  onDelete: (id: number) => void
  onStart: (car: Car) => void
  onStop: (id: number) => void
  onPageChange: (page: number) => void
}

const GarageLayout = ({
  total,
  winner,
  createForm,
  editForm,
  randomCount,
  cars,
  totalCars,
  page,
  isLoading,
  disableControls,
  startDisabled,
  stopDisabled,
  raceMap,
  disableRace,
  disableReset,
  disableGenerate,
  onRace,
  onReset,
  onGenerate,
  onSelect,
  onDelete,
  onStart,
  onStop,
  onPageChange,
}: GarageLayoutProps) => (
  <section className="page">
    <GarageHeader total={total} winner={winner} />
    <GarageForms createForm={createForm} editForm={editForm} />
    <RacePanel
      randomCount={randomCount}
      disableRace={disableRace}
      disableReset={disableReset}
      disableGenerate={disableGenerate}
      onRace={onRace}
      onReset={onReset}
      onGenerate={onGenerate}
    />
    <GarageListSection
      cars={cars}
      total={totalCars}
      page={page}
      isLoading={isLoading}
      disableControls={disableControls}
      startDisabled={startDisabled}
      stopDisabled={stopDisabled}
      raceMap={raceMap}
      onSelect={onSelect}
      onDelete={onDelete}
      onStart={onStart}
      onStop={onStop}
      onPageChange={onPageChange}
    />
  </section>
)

export default GarageLayout
