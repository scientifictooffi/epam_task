type RacePanelProps = {
  randomCount: number
  disableRace: boolean
  disableReset: boolean
  disableGenerate: boolean
  onRace: () => void
  onReset: () => void
  onGenerate: () => void
}

const RacePanel = ({
  randomCount,
  disableRace,
  disableReset,
  disableGenerate,
  onRace,
  onReset,
  onGenerate,
}: RacePanelProps) => (
  <div className="race-panel">
    <button className="race-panel__button" type="button" onClick={onRace} disabled={disableRace}>
      Race
    </button>
    <button className="race-panel__button" type="button" onClick={onReset} disabled={disableReset}>
      Reset
    </button>
    <button
      className="race-panel__button"
      type="button"
      onClick={onGenerate}
      disabled={disableGenerate}
    >
      Generate {randomCount} cars
    </button>
  </div>
)

export default RacePanel
