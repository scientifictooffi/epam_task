import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { Car } from '../types'
import { DEFAULT_COLOR } from '../constants/defaults'
import { GARAGE_PAGE_SIZE } from '../constants/pagination'
import { buildRandomCars } from '../utils/cars'
import { createCar, deleteCar, getCars, updateCar } from '../api/garage'
import { deleteWinner } from '../api/winners'
import type { CarPayload } from '../api/garage'

type GarageState = {
  page: number
  total: number
  cars: Car[]
  isLoading: boolean
  isMutating: boolean
  error: string | null
  selectedId: number | null
  createName: string
  createColor: string
  editName: string
  editColor: string
}

type StateShape = {
  garage: GarageState
}

const getGarageState = (state: StateShape): GarageState => state.garage

export const fetchCars = createAsyncThunk(
  'garage/fetchCars',
  async (page: number) => getCars(page),
)

export const createCarThunk = createAsyncThunk(
  'garage/createCar',
  async (payload: CarPayload, thunkApi) => {
    const created = await createCar(payload)
    const { page } = getGarageState(thunkApi.getState() as StateShape)
    await thunkApi.dispatch(fetchCars(page))
    return created
  },
)

export const createRandomCarsThunk = createAsyncThunk(
  'garage/createRandomCars',
  async (count: number, thunkApi) => {
    const cars = buildRandomCars(count)
    await cars.reduce<Promise<void>>(
      (promise, payload) =>
        promise.then(() => createCar(payload)).then(() => undefined),
      Promise.resolve(),
    )

    const { page } = getGarageState(thunkApi.getState() as StateShape)
    await thunkApi.dispatch(fetchCars(page))
    return count
  },
)

export const updateCarThunk = createAsyncThunk(
  'garage/updateCar',
  async (
    args: { id: number; payload: CarPayload },
    thunkApi,
  ) => {
    const updated = await updateCar(args.id, args.payload)
    const { page } = getGarageState(thunkApi.getState() as StateShape)
    await thunkApi.dispatch(fetchCars(page))
    return updated
  },
)

export const deleteCarThunk = createAsyncThunk(
  'garage/deleteCar',
  async (id: number, thunkApi) => {
    await deleteCar(id)
    try {
      await deleteWinner(id)
    } catch {
    }
    const { page, total } = getGarageState(thunkApi.getState() as StateShape)
    const remaining = Math.max(0, total - 1)
    const totalPages = Math.max(1, Math.ceil(remaining / GARAGE_PAGE_SIZE))
    const nextPage = Math.min(page, totalPages)

    if (nextPage !== page) {
      thunkApi.dispatch(setPage(nextPage))
    }

    await thunkApi.dispatch(fetchCars(nextPage))
    return id
  },
)

const initialState: GarageState = {
  page: 1,
  total: 0,
  cars: [],
  isLoading: false,
  isMutating: false,
  error: null,
  selectedId: null,
  createName: '',
  createColor: DEFAULT_COLOR,
  editName: '',
  editColor: DEFAULT_COLOR,
}

const garageSlice = createSlice({
  name: 'garage',
  initialState,
  reducers: {
    setPage(state, action: PayloadAction<number>) {
      state.page = action.payload
    },
    setSelectedId(state, action: PayloadAction<number | null>) {
      state.selectedId = action.payload
    },
    selectCar(state, action: PayloadAction<Car>) {
      state.selectedId = action.payload.id
      state.editName = action.payload.name
      state.editColor = action.payload.color
    },
    setCreateName(state, action: PayloadAction<string>) {
      state.createName = action.payload
    },
    setCreateColor(state, action: PayloadAction<string>) {
      state.createColor = action.payload
    },
    setEditName(state, action: PayloadAction<string>) {
      state.editName = action.payload
    },
    setEditColor(state, action: PayloadAction<string>) {
      state.editColor = action.payload
    },
    resetCreate(state) {
      state.createName = ''
      state.createColor = DEFAULT_COLOR
    },
    resetEdit(state) {
      state.selectedId = null
      state.editName = ''
      state.editColor = DEFAULT_COLOR
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCars.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchCars.fulfilled, (state, action) => {
        state.isLoading = false
        state.cars = action.payload.items
        state.total = action.payload.total
      })
      .addCase(fetchCars.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.error.message ?? 'Failed to load cars'
      })
      .addCase(createCarThunk.pending, (state) => {
        state.isMutating = true
        state.error = null
      })
      .addCase(createCarThunk.fulfilled, (state) => {
        state.isMutating = false
      })
      .addCase(createCarThunk.rejected, (state, action) => {
        state.isMutating = false
        state.error = action.error.message ?? 'Failed to create car'
      })
      .addCase(createRandomCarsThunk.pending, (state) => {
        state.isMutating = true
        state.error = null
      })
      .addCase(createRandomCarsThunk.fulfilled, (state) => {
        state.isMutating = false
      })
      .addCase(createRandomCarsThunk.rejected, (state, action) => {
        state.isMutating = false
        state.error = action.error.message ?? 'Failed to create random cars'
      })
      .addCase(updateCarThunk.pending, (state) => {
        state.isMutating = true
        state.error = null
      })
      .addCase(updateCarThunk.fulfilled, (state) => {
        state.isMutating = false
      })
      .addCase(updateCarThunk.rejected, (state, action) => {
        state.isMutating = false
        state.error = action.error.message ?? 'Failed to update car'
      })
      .addCase(deleteCarThunk.pending, (state) => {
        state.isMutating = true
        state.error = null
      })
      .addCase(deleteCarThunk.fulfilled, (state) => {
        state.isMutating = false
      })
      .addCase(deleteCarThunk.rejected, (state, action) => {
        state.isMutating = false
        state.error = action.error.message ?? 'Failed to delete car'
      })
  },
})

export const {
  setPage,
  setSelectedId,
  selectCar,
  setCreateName,
  setCreateColor,
  setEditName,
  setEditColor,
  resetCreate,
  resetEdit,
} = garageSlice.actions

export default garageSlice.reducer
