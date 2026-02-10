import { useMemo } from 'react'
import { MAX_CAR_NAME_LENGTH } from '../../../constants/validation'
import { useAppDispatch, useAppSelector } from '../../../store/hooks'
import { createCarThunk, resetCreate, setCreateColor, setCreateName } from '../../../store/garageSlice'
import { getCarNameError, normalizeCarName } from '../../../utils/validation'

type UseCreateCarFormArgs = {
  isFormDisabled: boolean
  isMutating: boolean
}

export const useCreateCarForm = ({ isFormDisabled, isMutating }: UseCreateCarFormArgs) => {
  const dispatch = useAppDispatch()
  const { createName, createColor } = useAppSelector((state) => state.garage)
  const createError = useMemo(() => getCarNameError(createName), [createName])

  const submitCreate = async () => {
    if (createError) {
      return
    }
    await dispatch(
      createCarThunk({ name: normalizeCarName(createName), color: createColor }),
    ).unwrap()
    dispatch(resetCreate())
  }

  return {
    title: 'Create car',
    name: createName,
    color: createColor,
    submitLabel: 'Create',
    disabled: isFormDisabled,
    submitDisabled: Boolean(createError) || isMutating || isFormDisabled,
    error: createError,
    maxLength: MAX_CAR_NAME_LENGTH,
    onNameChange: (value: string) => dispatch(setCreateName(value)),
    onColorChange: (value: string) => dispatch(setCreateColor(value)),
    onSubmit: submitCreate,
  }
}
