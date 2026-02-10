import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '../../../store/hooks'
import { fetchCars } from '../../../store/garageSlice'

export const useGarageData = () => {
  const dispatch = useAppDispatch()
  const state = useAppSelector((stateValue) => stateValue.garage)

  useEffect(() => {
    dispatch(fetchCars(state.page))
  }, [dispatch, state.page])

  return state
}
