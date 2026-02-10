import { API_PATHS } from '../constants/api'
import type { DriveStatus, EngineStatus } from '../types'
import { buildUrl, requestJson } from './http'

const ENGINE_METHOD = 'PATCH'

export const startEngine = async (id: number): Promise<EngineStatus> => {
  const { data } = await requestJson<EngineStatus>(
    buildUrl(API_PATHS.engine, { id, status: 'started' }),
    { method: ENGINE_METHOD },
  )

  return data
}

export const stopEngine = async (id: number): Promise<EngineStatus> => {
  const { data } = await requestJson<EngineStatus>(
    buildUrl(API_PATHS.engine, { id, status: 'stopped' }),
    { method: ENGINE_METHOD },
  )

  return data
}

export const drive = async (id: number): Promise<DriveStatus> => {
  const { data } = await requestJson<DriveStatus>(
    buildUrl(API_PATHS.engine, { id, status: 'drive' }),
    { method: ENGINE_METHOD },
  )

  return data
}
