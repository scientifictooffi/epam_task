import type { Car, SortField, SortOrder, Winner } from '../../../types'
import { WINNERS_PAGE_SIZE } from '../../../constants/pagination'

type CarMap = Record<number, Car>

type WinnersTableProps = {
  items: Winner[]
  cars: CarMap
  page: number
  sortBy: SortField
  order: SortOrder
  onSort: (field: SortField) => void
}

const getSortIndicator = (current: SortField, order: SortOrder, field: SortField): string => {
  if (current !== field) {
    return ''
  }

  return order === 'asc' ? '↑' : '↓'
}

const WinnersTable = ({ items, cars, page, sortBy, order, onSort }: WinnersTableProps) => (
  <table className="winners-table">
    <thead>
      <tr>
        <th className="winners-table__cell">№</th>
        <th className="winners-table__cell">Car</th>
        <th className="winners-table__cell">Name</th>
        <th className="winners-table__cell">
          <button
            type="button"
            className="winners-table__sort"
            onClick={() => onSort('wins')}
          >
            Wins {getSortIndicator(sortBy, order, 'wins')}
          </button>
        </th>
        <th className="winners-table__cell">
          <button
            type="button"
            className="winners-table__sort"
            onClick={() => onSort('time')}
          >
            Best time {getSortIndicator(sortBy, order, 'time')}
          </button>
        </th>
      </tr>
    </thead>
    <tbody>
      {items.map((winner, index) => {
        const car = cars[winner.id]
        const rowNumber = (page - 1) * WINNERS_PAGE_SIZE + index + 1
        return (
          <tr key={winner.id}>
            <td className="winners-table__cell">{rowNumber}</td>
            <td className="winners-table__cell">
              <div
                className="winners-table__car"
                style={{ backgroundColor: car?.color ?? '#cbd5f5' }}
              />
            </td>
            <td className="winners-table__cell">{car?.name ?? 'Unknown'}</td>
            <td className="winners-table__cell">{winner.wins}</td>
            <td className="winners-table__cell">{winner.time.toFixed(2)}</td>
          </tr>
        )
      })}
    </tbody>
  </table>
)

export default WinnersTable
