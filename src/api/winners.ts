import { API_PATHS } from '../constants/api'
import { WINNERS_PAGE_SIZE } from '../constants/pagination'
import type { SortField, SortOrder, Winner } from '../types'
import { buildUrl, getTotalCount, requestJson } from './http'

export type WinnerPayload = Omit<Winner, 'id'>

export type WinnersListResponse = {
  items: Winner[]
  total: number
}

export const getWinners = async (
  page: number,
  sortBy: SortField,
  order: SortOrder,
  limit = WINNERS_PAGE_SIZE,
): Promise<WinnersListResponse> => {
  const { data, headers } = await requestJson<Winner[]>(
    buildUrl(API_PATHS.winners, {
      _page: page,
      _limit: limit,
      _sort: sortBy,
      _order: order,
    }),
  )

  return {
    items: data,
    total: getTotalCount(headers),
  }
}

export const getWinner = async (id: number): Promise<Winner> => {
  const { data } = await requestJson<Winner>(
    buildUrl(`${API_PATHS.winners}/${id}`),
  )

  return data
}

export const createWinner = async (payload: Winner): Promise<Winner> => {
  const { data } = await requestJson<Winner>(buildUrl(API_PATHS.winners), {
    method: 'POST',
    body: JSON.stringify(payload),
  })

  return data
}

export const updateWinner = async (
  id: number,
  payload: WinnerPayload,
): Promise<Winner> => {
  const { data } = await requestJson<Winner>(
    buildUrl(`${API_PATHS.winners}/${id}`),
    {
      method: 'PUT',
      body: JSON.stringify(payload),
    },
  )

  return data
}

export const deleteWinner = async (id: number): Promise<void> => {
  await requestJson<unknown>(buildUrl(`${API_PATHS.winners}/${id}`), {
    method: 'DELETE',
  })
}
