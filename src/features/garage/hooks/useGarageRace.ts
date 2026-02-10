import { useCallback, useEffect, useMemo, useRef } from 'react'
import { drive, startEngine, stopEngine } from '../../../api/engine'
import { ApiError } from '../../../api/http'
import { createWinner, getWinner, updateWinner } from '../../../api/winners'
import { MIN_RACE_DURATION_MS } from '../../../constants/race'
import { formatSeconds } from '../../../utils/time'
import { useAppDispatch } from '../../../store/hooks'
import {
  clearWinner,
  removeCarState,
  resetRace,
  setCarStatus,
  setWinner,
} from '../../../store/raceSlice'
import type { Car } from '../../../types'
import type { CarRaceState } from '../../../store/raceSlice'

type RaceCarsMap = Record<number, CarRaceState | undefined>
type RaceDeps = {
  bumpToken: (id: number) => number
  isTokenCurrent: (id: number, token: number) => boolean
  winnerRef: React.MutableRefObject<{ id: number; name: string; time: number } | null>
}

const useRaceRefs = (
  cars: Car[],
  raceCars: RaceCarsMap,
  winner: { id: number; name: string; time: number } | null,
) => {
  const carsRef = useRef(cars)
  const raceCarsRef = useRef(raceCars)
  const winnerRef = useRef(winner)

  useEffect(() => {
    carsRef.current = cars
  }, [cars])

  useEffect(() => {
    raceCarsRef.current = raceCars
  }, [raceCars])

  useEffect(() => {
    winnerRef.current = winner
  }, [winner])

  return { carsRef, raceCarsRef, winnerRef }
}

const useRaceTokens = (carsRef: React.MutableRefObject<Car[]>) => {
  const tokensRef = useRef<Record<number, number>>({})

  const bumpToken = useCallback((id: number) => {
    const next = (tokensRef.current[id] ?? 0) + 1
    tokensRef.current[id] = next
    return next
  }, [])

  const isTokenCurrent = useCallback(
    (id: number, token: number) => tokensRef.current[id] === token,
    [],
  )

  const invalidateAllTokens = useCallback(() => {
    carsRef.current.forEach((car) => {
      bumpToken(car.id)
    })
  }, [bumpToken, carsRef])

  const removeToken = useCallback((id: number) => {
    delete tokensRef.current[id]
  }, [])

  return useMemo(
    () => ({ bumpToken, isTokenCurrent, invalidateAllTokens, removeToken }),
    [bumpToken, invalidateAllTokens, isTokenCurrent, removeToken],
  )
}

const computeDurationMs = (distance: number, velocity: number) =>
  Math.max(MIN_RACE_DURATION_MS, Math.round(distance / velocity))

const saveWinner = async (carId: number, timeSeconds: number) => {
  try {
    const existing = await getWinner(carId)
    const bestTime = Math.min(existing.time, timeSeconds)
    await updateWinner(carId, { wins: existing.wins + 1, time: bestTime })
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      await createWinner({ id: carId, wins: 1, time: timeSeconds })
      return
    }
    throw error
  }
}

const resolveWinner = async (
  car: Car,
  durationMs: number,
  deps: RaceDeps,
  dispatch: ReturnType<typeof useAppDispatch>,
) => {
  if (deps.winnerRef.current) {
    return
  }

  const timeSeconds = formatSeconds(durationMs)
  deps.winnerRef.current = { id: car.id, name: car.name, time: timeSeconds }
  dispatch(setWinner({ id: car.id, name: car.name, time: timeSeconds }))
  try {
    await saveWinner(car.id, timeSeconds)
  } catch {
  }
}

const startCar = async (car: Car, deps: RaceDeps, dispatch: ReturnType<typeof useAppDispatch>) => {
  const token = deps.bumpToken(car.id)
  dispatch(setCarStatus({ id: car.id, status: 'starting' }))

  try {
    const { distance, velocity } = await startEngine(car.id)
    if (!deps.isTokenCurrent(car.id, token)) {
      return
    }
    const durationMs = computeDurationMs(distance, velocity)
    dispatch(setCarStatus({ id: car.id, status: 'driving', durationMs }))
    const result = await drive(car.id)
    if (!deps.isTokenCurrent(car.id, token)) {
      return
    }
    if (!result.success) {
      dispatch(setCarStatus({ id: car.id, status: 'failed' }))
      return
    }
    dispatch(setCarStatus({ id: car.id, status: 'finished' }))
    await resolveWinner(car, durationMs, deps, dispatch)
  } catch {
    if (deps.isTokenCurrent(car.id, token)) {
      dispatch(setCarStatus({ id: car.id, status: 'failed' }))
    }
  }
}

const stopCar = async (id: number, deps: RaceDeps, dispatch: ReturnType<typeof useAppDispatch>) => {
  dispatch(setCarStatus({ id, status: 'stopping' }))
  const token = deps.bumpToken(id)
  try {
    await stopEngine(id)
  } finally {
    if (deps.isTokenCurrent(id, token)) {
      dispatch(setCarStatus({ id, status: 'idle' }))
    }
  }
}

const useRaceStatus = (raceCars: RaceCarsMap) => {
  const isRaceActive = useMemo(
    () =>
      Object.values(raceCars).some(
        (car) => car?.status === 'starting' || car?.status === 'driving',
      ),
    [raceCars],
  )

  const canResetRace = useMemo(
    () => Object.values(raceCars).some((car) => car?.status !== 'idle'),
    [raceCars],
  )

  return { isRaceActive, canResetRace }
}

const raceStart = async (
  cars: Car[],
  isRaceActive: boolean,
  dispatch: ReturnType<typeof useAppDispatch>,
  invalidateAllTokens: () => void,
  deps: RaceDeps,
) => {
  if (cars.length === 0 || isRaceActive) {
    return
  }
  dispatch(clearWinner())
  invalidateAllTokens()
  await Promise.all(cars.map((car) => stopEngine(car.id).catch(() => null)))
  dispatch(resetRace())
  cars.forEach((car) => {
    void startCar(car, deps, dispatch)
  })
}

const raceReset = async (
  carsRef: React.MutableRefObject<Car[]>,
  dispatch: ReturnType<typeof useAppDispatch>,
  invalidateAllTokens: () => void,
) => {
  invalidateAllTokens()
  await Promise.all(carsRef.current.map((car) => stopEngine(car.id).catch(() => null)))
  dispatch(resetRace())
}

const useRaceHandlers = (
  cars: Car[],
  carsRef: React.MutableRefObject<Car[]>,
  raceCarsRef: React.MutableRefObject<RaceCarsMap>,
  deps: RaceDeps,
  isRaceActive: boolean,
  dispatch: ReturnType<typeof useAppDispatch>,
  invalidateAllTokens: () => void,
  removeToken: (id: number) => void,
) => {
  const handleStartCar = useCallback((car: Car) => {
    const current = raceCarsRef.current[car.id]
    if (current?.status === 'starting' || current?.status === 'driving') {
      return
    }
    void startCar(car, deps, dispatch)
  }, [dispatch, deps, raceCarsRef])

  const handleStopCar = useCallback((id: number) => {
    void stopCar(id, deps, dispatch)
  }, [dispatch, deps])

  const handleRaceStart = useCallback(
    () => raceStart(cars, isRaceActive, dispatch, invalidateAllTokens, deps),
    [cars, deps, dispatch, invalidateAllTokens, isRaceActive],
  )

  const handleRaceReset = useCallback(
    () => raceReset(carsRef, dispatch, invalidateAllTokens),
    [carsRef, dispatch, invalidateAllTokens],
  )

  const handleRemoveCar = useCallback((id: number) => {
    dispatch(removeCarState(id))
    removeToken(id)
  }, [dispatch, removeToken])

  useEffect(() => () => void handleRaceReset(), [handleRaceReset])

  return { handleStartCar, handleStopCar, handleRaceStart, handleRaceReset, handleRemoveCar }
}

export const useGarageRace = (
  cars: Car[],
  raceCars: RaceCarsMap,
  winner: { id: number; name: string; time: number } | null,
) => {
  const dispatch = useAppDispatch()
  const { carsRef, raceCarsRef, winnerRef } = useRaceRefs(cars, raceCars, winner)
  const { bumpToken, isTokenCurrent, invalidateAllTokens, removeToken } = useRaceTokens(carsRef)
  const { isRaceActive, canResetRace } = useRaceStatus(raceCars)

  const raceDeps = useMemo(
    () => ({ bumpToken, isTokenCurrent, winnerRef }),
    [bumpToken, isTokenCurrent, winnerRef],
  )

  const handlers = useRaceHandlers(
    cars,
    carsRef,
    raceCarsRef,
    raceDeps,
    isRaceActive,
    dispatch,
    invalidateAllTokens,
    removeToken,
  )

  return {
    winner,
    isRaceActive,
    canResetRace,
    raceCars,
    ...handlers,
  }
}
