export type Car = {
  id: number
  name: string
  color: string
}

export type Winner = {
  id: number
  wins: number
  time: number
}

export type EngineStatus = {
  velocity: number
  distance: number
}

export type DriveStatus = {
  success: boolean
}

export type SortField = 'wins' | 'time'
export type SortOrder = 'asc' | 'desc'
