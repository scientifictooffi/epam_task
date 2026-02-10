import type { RaceStatus } from '../../../store/raceSlice'

type CarControlsProps = {
  status: RaceStatus
  controlsDisabled: boolean
  startDisabled: boolean
  stopDisabled: boolean
  onSelect: () => void
  onDelete: () => void
  onStart: () => void
  onStop: () => void
}

const CarControls = ({
  status,
  controlsDisabled,
  startDisabled,
  stopDisabled,
  onSelect,
  onDelete,
  onStart,
  onStop,
}: CarControlsProps) => {
  const isIdle = status === 'idle'
  const isStopping = status === 'stopping'

  return (
    <div className="car-row__controls">
      <button className="car-row__button" type="button" onClick={onSelect} disabled={controlsDisabled}>
        Select
      </button>
      <button className="car-row__button" type="button" onClick={onDelete} disabled={controlsDisabled}>
        Remove
      </button>
      <button
        className="car-row__button"
        type="button"
        onClick={onStart}
        disabled={startDisabled || status !== 'idle'}
      >
        Start
      </button>
      <button
        className="car-row__button"
        type="button"
        onClick={onStop}
        disabled={stopDisabled || isIdle || isStopping}
      >
        Stop
      </button>
    </div>
  )
}

export default CarControls
