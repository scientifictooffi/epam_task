import GarageLayout from '../features/garage/components/GarageLayout'
import { RANDOM_CAR_COUNT } from '../constants/garage'
import { useAppSelector } from '../store/hooks'
import { useCreateCarForm } from '../features/garage/hooks/useCreateCarForm'
import { useEditCarForm } from '../features/garage/hooks/useEditCarForm'
import { useGarageActions } from '../features/garage/hooks/useGarageActions'
import { useGarageData } from '../features/garage/hooks/useGarageData'
import { useGarageRace } from '../features/garage/hooks/useGarageRace'

const GaragePage = () => {
  const { cars, total, page, isLoading, isMutating } = useGarageData()
  const { cars: raceCars, winner } = useAppSelector((state) => state.race)
  const race = useGarageRace(cars, raceCars, winner)
  const isFormDisabled = isMutating || race.isRaceActive
  const createForm = useCreateCarForm({ isFormDisabled, isMutating })
  const editForm = useEditCarForm({ isFormDisabled, isMutating })
  const { handleDelete, handleGenerateCars, handlePageChange } = useGarageActions({
    selectedId: editForm.selectedId,
    randomCount: RANDOM_CAR_COUNT,
    resetEdit: editForm.resetEdit,
    removeCarState: race.handleRemoveCar,
  })
  const disableControls = race.isRaceActive || isMutating
  const startDisabled = isMutating || race.isRaceActive
  const stopDisabled = isMutating

  return (
    <GarageLayout
      total={total}
      winner={race.winner}
      createForm={createForm}
      editForm={editForm.form}
      randomCount={RANDOM_CAR_COUNT}
      cars={cars}
      totalCars={total}
      page={page}
      isLoading={isLoading}
      disableControls={disableControls}
      startDisabled={startDisabled}
      stopDisabled={stopDisabled}
      raceMap={race.raceCars}
      disableRace={cars.length === 0 || startDisabled}
      disableReset={!race.canResetRace || isMutating}
      disableGenerate={isMutating || race.isRaceActive}
      onRace={race.handleRaceStart}
      onReset={race.handleRaceReset}
      onGenerate={handleGenerateCars}
      onSelect={editForm.handleSelect}
      onDelete={handleDelete}
      onStart={race.handleStartCar}
      onStop={race.handleStopCar}
      onPageChange={handlePageChange}
    />
  )
}

export default GaragePage
