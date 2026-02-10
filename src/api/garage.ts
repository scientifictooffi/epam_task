import { API_PATHS } from '../constants/api'
import { GARAGE_PAGE_SIZE } from '../constants/pagination'
import type { Car } from '../types'
import { buildUrl, getTotalCount, requestJson } from './http'

export type CarPayload = Omit<Car, 'id'>

export type CarListResponse = {
  items: Car[]
  total: number
}

export const getCars = async (
  page: number,
  limit = GARAGE_PAGE_SIZE,
): Promise<CarListResponse> => {
  const { data, headers } = await requestJson<Car[]>(
    buildUrl(API_PATHS.garage, { _page: page, _limit: limit }),
  )

  return {
    items: data,
    total: getTotalCount(headers),
  }
}

export const getCar = async (id: number): Promise<Car> => {
  const { data } = await requestJson<Car>(
    buildUrl(`${API_PATHS.garage}/${id}`),
  )

  return data
}

export const getCarsByIds = async (ids: number[]): Promise<Car[]> => {
  if (ids.length === 0) {
    return []
  }

  const { data } = await requestJson<Car[]>(
    buildUrl(API_PATHS.garage, { id: ids }),
  )

  return data
}

export const createCar = async (payload: CarPayload): Promise<Car> => {
  const { data } = await requestJson<Car>(buildUrl(API_PATHS.garage), {
    method: 'POST',
    body: JSON.stringify(payload),
  })

  return data
}

export const updateCar = async (
  id: number,
  payload: CarPayload,
): Promise<Car> => {
  const { data } = await requestJson<Car>(
    buildUrl(`${API_PATHS.garage}/${id}`),
    {
      method: 'PUT',
      body: JSON.stringify(payload),
    },
  )

  return data
}

export const deleteCar = async (id: number): Promise<void> => {
  await requestJson<unknown>(buildUrl(`${API_PATHS.garage}/${id}`), {
    method: 'DELETE',
  })
}
