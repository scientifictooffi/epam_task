import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '../../../store/hooks'
import { fetchWinners, setOrder, setPage, setSortBy } from '../../../store/winnersSlice'

export const useWinnersData = () => {
  const dispatch = useAppDispatch()
  const state = useAppSelector((stateValue) => stateValue.winners)

  useEffect(() => {
    dispatch(fetchWinners())
  }, [dispatch, state.page, state.sortBy, state.order])

  const handlePageChange = (nextPage: number) => {
    dispatch(setPage(nextPage))
  }

  const handleSort = (field: 'wins' | 'time') => {
    if (state.sortBy === field) {
      dispatch(setOrder(state.order === 'asc' ? 'desc' : 'asc'))
      return
    }
    dispatch(setSortBy(field))
    dispatch(setOrder('desc'))
  }

  return {
    ...state,
    handlePageChange,
    handleSort,
  }
}
