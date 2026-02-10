import { useMemo } from 'react'
import { MAX_CAR_NAME_LENGTH } from '../../../constants/validation'
import { useAppDispatch, useAppSelector } from '../../../store/hooks'
import { resetEdit, selectCar, setEditColor, setEditName, updateCarThunk } from '../../../store/garageSlice'
import { getCarNameError, normalizeCarName } from '../../../utils/validation'
import type { Car } from '../../../types'

type UseEditCarFormArgs = {
  isFormDisabled: boolean
  isMutating: boolean
}

export const useEditCarForm = ({ isFormDisabled, isMutating }: UseEditCarFormArgs) => {
  const dispatch = useAppDispatch()
  const { editName, editColor, selectedId } = useAppSelector((state) => state.garage)
  const editError = useMemo(
    () => (selectedId === null ? null : getCarNameError(editName)),
    [editName, selectedId],
  )

  const submitEdit = async () => {
    if (selectedId === null || editError) {
      return
    }
    await dispatch(
      updateCarThunk({
        id: selectedId,
        payload: { name: normalizeCarName(editName), color: editColor },
      }),
    ).unwrap()
    dispatch(resetEdit())
  }

  const handleSelect = (car: Car) => {
    dispatch(selectCar(car))
  }

  return {
    selectedId,
    resetEdit: () => dispatch(resetEdit()),
    handleSelect,
    form: {
      title: 'Edit car',
      name: editName,
      color: editColor,
      submitLabel: 'Update',
      disabled: isFormDisabled || selectedId === null,
      submitDisabled: Boolean(editError) || isMutating || isFormDisabled,
      error: editError,
      maxLength: MAX_CAR_NAME_LENGTH,
      onNameChange: (value: string) => dispatch(setEditName(value)),
      onColorChange: (value: string) => dispatch(setEditColor(value)),
      onSubmit: submitEdit,
    },
  }
}
