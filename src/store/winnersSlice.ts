import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { Car, SortField, SortOrder, Winner } from '../types'
import { getCarsByIds } from '../api/garage'
import { deleteWinner, getWinners } from '../api/winners'

type CarMap = Record<number, Car>

type WinnersState = {
  page: number
  sortBy: SortField
  order: SortOrder
  items: Winner[]
  total: number
  cars: CarMap
  isLoading: boolean
  error: string | null
}

const initialState: WinnersState = {
  page: 1,
  sortBy: 'wins',
  order: 'desc',
  items: [],
  total: 0,
  cars: {},
  isLoading: false,
  error: null,
}

type StateShape = {
  winners: WinnersState
}

const getWinnersState = (state: StateShape): WinnersState => state.winners

export const fetchWinners = createAsyncThunk(
  'winners/fetchWinners',
  async (_: void, thunkApi) => {
    const { page, sortBy, order } = getWinnersState(
      thunkApi.getState() as StateShape,
    )
    const response = await getWinners(page, sortBy, order)
    const winnerIds = response.items.map((winner) => winner.id)
    const cars = await getCarsByIds(winnerIds)

    const carMap = cars.reduce<CarMap>((acc, car) => {
      acc[car.id] = car
      return acc
    }, {})

    const missingIds = winnerIds.filter((id) => !carMap[id])
    if (missingIds.length > 0) {
      await Promise.all(missingIds.map((id) => deleteWinner(id).catch(() => null)))
    }

    return {
      items: response.items,
      total: response.total,
      cars: carMap,
    }
  },
)

const winnersSlice = createSlice({
  name: 'winners',
  initialState,
  reducers: {
    setPage(state, action: PayloadAction<number>) {
      state.page = action.payload
    },
    setSortBy(state, action: PayloadAction<SortField>) {
      state.sortBy = action.payload
    },
    setOrder(state, action: PayloadAction<SortOrder>) {
      state.order = action.payload
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWinners.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchWinners.fulfilled, (state, action) => {
        state.isLoading = false
        state.items = action.payload.items
        state.total = action.payload.total
        state.cars = action.payload.cars
      })
      .addCase(fetchWinners.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.error.message ?? 'Failed to load winners'
      })
  },
})

export const { setPage, setSortBy, setOrder } = winnersSlice.actions

export default winnersSlice.reducer
