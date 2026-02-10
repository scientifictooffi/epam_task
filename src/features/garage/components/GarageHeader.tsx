type GarageHeaderProps = {
  total: number
  winner: { name: string; time: number } | null
}

const GarageHeader = ({ total, winner }: GarageHeaderProps) => (
  <>
    <h1 className="page__title">Garage ({total})</h1>
    <p className="page__hint">Create, manage, and race your cars here.</p>
    {winner && (
      <div className="winner-banner">
        Winner: {winner.name} ({winner.time}s)
      </div>
    )}
  </>
)

export default GarageHeader
