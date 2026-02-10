type PaginationProps = {
  page: number
  total: number
  pageSize: number
  onPageChange: (page: number) => void
  disabled?: boolean
}

const getTotalPages = (total: number, pageSize: number): number =>
  Math.max(1, Math.ceil(total / pageSize))

const Pagination = ({
  page,
  total,
  pageSize,
  onPageChange,
  disabled = false,
}: PaginationProps) => {
  const totalPages = getTotalPages(total, pageSize)
  const canGoPrev = page > 1 && !disabled
  const canGoNext = page < totalPages && !disabled

  const handlePrev = () => {
    if (canGoPrev) {
      onPageChange(page - 1)
    }
  }

  const handleNext = () => {
    if (canGoNext) {
      onPageChange(page + 1)
    }
  }

  return (
    <div className="pagination">
      <button
        className="pagination__button"
        type="button"
        onClick={handlePrev}
        disabled={!canGoPrev}
      >
        Prev
      </button>
      <span className="pagination__info">
        Page {page} of {totalPages}
      </span>
      <button
        className="pagination__button"
        type="button"
        onClick={handleNext}
        disabled={!canGoNext}
      >
        Next
      </button>
    </div>
  )
}

export default Pagination
