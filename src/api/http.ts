import { API_BASE_URL } from '../constants/api'

type JsonResult<T> = {
  data: T
  headers: Headers
}

type QueryValue = string | number | boolean | null | undefined
type QueryParam = QueryValue | QueryValue[]

export class ApiError extends Error {
  status: number

  constructor(status: number, message: string) {
    super(message || `Request failed with status ${status}`)
    this.status = status
  }
}

export const buildUrl = (
  path: string,
  params?: Record<string, QueryParam>,
): string => {
  const url = new URL(path, API_BASE_URL)

  Object.entries(params ?? {}).forEach(([key, value]) => {
    if (Array.isArray(value)) {
      value.forEach((item) => {
        if (item === undefined || item === null) {
          return
        }
        url.searchParams.append(key, String(item))
      })
      return
    }

    if (value !== undefined && value !== null) {
      url.searchParams.set(key, String(value))
    }
  })

  return url.toString()
}

const withJsonHeaders = (init?: RequestInit): RequestInit => {
  const headers = new Headers(init?.headers)

  if (init?.body) {
    headers.set('Content-Type', 'application/json')
  }

  return { ...init, headers }
}

export const requestJson = async <T>(
  url: string,
  init?: RequestInit,
): Promise<JsonResult<T>> => {
  const response = await fetch(url, withJsonHeaders(init))

  if (!response.ok) {
    const message = await response.text()
    throw new ApiError(response.status, message)
  }

  const data = (await response.json()) as T
  return { data, headers: response.headers }
}

export const getTotalCount = (headers: Headers): number => {
  const raw = headers.get('x-total-count')
  return raw ? Number(raw) : 0
}
