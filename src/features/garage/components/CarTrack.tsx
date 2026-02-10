import type { RaceStatus } from '../../../store/raceSlice'
import useCarAnimation from '../hooks/useCarAnimation'

type CarTrackProps = {
  color: string
  status: RaceStatus
  durationMs: number
}

const CarTrack = ({ color, status, durationMs }: CarTrackProps) => {
  const { trackRef, carRef, style } = useCarAnimation(status, durationMs)

  return (
    <div className="car-row__track" ref={trackRef}>
      <div className="car-row__car" ref={carRef} style={{ backgroundColor: color, ...style }} />
    </div>
  )
}

export default CarTrack
