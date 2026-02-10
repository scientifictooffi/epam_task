import Pagination from '../components/Pagination'
import { WINNERS_PAGE_SIZE } from '../constants/pagination'
import WinnersTable from '../features/winners/components/WinnersTable'
import { useWinnersData } from '../features/winners/hooks/useWinnersData'

const WinnersPage = () => {
  const { items, total, page, sortBy, order, cars, isLoading, handlePageChange, handleSort } =
    useWinnersData()

  return (
    <section className="page">
      <h1 className="page__title">Winners ({total})</h1>
      <p className="page__hint">Race winners and their best times.</p>
      <div className="winners-list">
        {isLoading ? (
          <p className="page__hint">Loading winners...</p>
        ) : total === 0 ? (
          <p className="page__hint">No winners yet.</p>
        ) : (
          <>
            <WinnersTable
              items={items}
              cars={cars}
              page={page}
              sortBy={sortBy}
              order={order}
              onSort={handleSort}
            />
            <Pagination
              page={page}
              total={total}
              pageSize={WINNERS_PAGE_SIZE}
              onPageChange={handlePageChange}
            />
          </>
        )}
      </div>
    </section>
  )
}

export default WinnersPage
