import { useAppDispatch } from '../../../store/hooks'
import { createRandomCarsThunk, deleteCarThunk, setPage } from '../../../store/garageSlice'

type UseGarageActionsArgs = {
  selectedId: number | null
  randomCount: number
  resetEdit: () => void
  removeCarState: (id: number) => void
}

export const useGarageActions = ({
  selectedId,
  randomCount,
  resetEdit,
  removeCarState,
}: UseGarageActionsArgs) => {
  const dispatch = useAppDispatch()

  const handleDelete = (id: number) => {
    if (selectedId === id) {
      resetEdit()
    }
    removeCarState(id)
    dispatch(deleteCarThunk(id))
  }

  const handleGenerateCars = () => {
    dispatch(createRandomCarsThunk(randomCount))
  }

  const handlePageChange = (nextPage: number) => dispatch(setPage(nextPage))

  return { handleDelete, handleGenerateCars, handlePageChange }
}
