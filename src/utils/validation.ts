import { MAX_CAR_NAME_LENGTH } from '../constants/validation'

export const normalizeCarName = (value: string): string => value.trim()

export const getCarNameError = (value: string): string | null => {
  const normalized = normalizeCarName(value)

  if (!normalized) {
    return 'Name is required'
  }

  if (normalized.length > MAX_CAR_NAME_LENGTH) {
    return `Name must be at most ${MAX_CAR_NAME_LENGTH} characters`
  }

  return null
}
