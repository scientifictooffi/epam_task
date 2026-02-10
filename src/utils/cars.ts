import type { CarPayload } from '../api/garage'
import { CAR_BRANDS, CAR_MODELS } from '../constants/randomCars'
import { getRandomHexColor, getRandomItem } from './random'

export const buildRandomCar = (): CarPayload => ({
  name: `${getRandomItem(CAR_BRANDS)} ${getRandomItem(CAR_MODELS)}`,
  color: getRandomHexColor(),
})

export const buildRandomCars = (count: number): CarPayload[] =>
  Array.from({ length: count }, () => buildRandomCar())
