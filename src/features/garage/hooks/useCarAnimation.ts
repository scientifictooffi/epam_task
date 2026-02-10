import { useEffect, useRef, useState } from 'react'
import type { RaceStatus } from '../../../store/raceSlice'
import { TRACK_PADDING_PX } from '../../../constants/race'

type AnimationStyle = { transform: string; transition: string }

const getDistance = (track: HTMLDivElement | null, car: HTMLDivElement | null) => {
  const trackWidth = track?.clientWidth ?? 0
  const carWidth = car?.clientWidth ?? 0
  return Math.max(0, trackWidth - carWidth - TRACK_PADDING_PX)
}

const useCarAnimation = (status: RaceStatus, durationMs: number) => {
  const trackRef = useRef<HTMLDivElement | null>(null)
  const carRef = useRef<HTMLDivElement | null>(null)
  const distanceRef = useRef<number>(0)
  const [style, setStyle] = useState<AnimationStyle>({
    transform: 'translateX(0px)',
    transition: 'none',
  })

  const resetPosition = () => {
    setStyle({ transform: 'translateX(0px)', transition: 'none' })
    distanceRef.current = 0
  }

  const freezePosition = () => {
    const node = carRef.current
    const computed = node ? window.getComputedStyle(node).transform : 'none'
    setStyle({ transform: computed === 'none' ? 'translateX(0px)' : computed, transition: 'none' })
  }

  const placeAtFinish = () => {
    setStyle({ transform: `translateX(${distanceRef.current}px)`, transition: 'none' })
  }

  const startAnimation = (duration: number) => {
    const distance = getDistance(trackRef.current, carRef.current)
    distanceRef.current = distance
    setStyle({ transform: `translateX(${distance}px)`, transition: `transform ${duration}ms linear` })
  }

  useEffect(() => {
    if (status === 'driving') {
      startAnimation(durationMs)
      return
    }
    if (status === 'finished') {
      placeAtFinish()
      return
    }
    if (status === 'failed' || status === 'stopping') {
      freezePosition()
      return
    }
    resetPosition()
  }, [durationMs, status])

  return { trackRef, carRef, style }
}

export default useCarAnimation
