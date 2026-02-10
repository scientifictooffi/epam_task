import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

export type RaceStatus =
  | 'idle'
  | 'starting'
  | 'driving'
  | 'stopping'
  | 'finished'
  | 'failed'

export type CarRaceState = {
  status: RaceStatus
  durationMs: number
}

type WinnerBanner = {
  id: number
  name: string
  time: number
}

type RaceState = {
  cars: Record<number, CarRaceState>
  winner: WinnerBanner | null
}

const initialState: RaceState = {
  cars: {},
  winner: null,
}

const raceSlice = createSlice({
  name: 'race',
  initialState,
  reducers: {
    setCarStatus(
      state,
      action: PayloadAction<{ id: number; status: RaceStatus; durationMs?: number }>,
    ) {
      const current = state.cars[action.payload.id]
      state.cars[action.payload.id] = {
        status: action.payload.status,
        durationMs: action.payload.durationMs ?? current?.durationMs ?? 0,
      }
    },
    removeCarState(state, action: PayloadAction<number>) {
      delete state.cars[action.payload]
    },
    resetRace(state) {
      state.cars = {}
      state.winner = null
    },
    clearWinner(state) {
      state.winner = null
    },
    setWinner(state, action: PayloadAction<WinnerBanner>) {
      if (!state.winner) {
        state.winner = action.payload
      }
    },
  },
})

export const { setCarStatus, removeCarState, resetRace, clearWinner, setWinner } =
  raceSlice.actions

export default raceSlice.reducer
