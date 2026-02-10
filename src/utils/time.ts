import { MS_IN_SECOND } from '../constants/race'

export const formatSeconds = (ms: number): number =>
  Number((ms / MS_IN_SECOND).toFixed(2))
