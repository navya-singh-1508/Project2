import { PRICE_RANGES, SORT_OPTIONS } from '../constants/filters'

export default function Filters({
  sortBy,
  onSortChange,
  priceRangeId,
  onPriceRangeChange,
  disabled = false,
}) {
  return (
    <div className="filters">
      <div className="filters__group">
        <label htmlFor="filter-sort" className="filters__label">
          Sort by
        </label>
        <select
          id="filter-sort"
          className="filters__select"
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
          disabled={disabled}
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.id} value={opt.id}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
      <div className="filters__group">
        <label htmlFor="filter-price" className="filters__label">
          Price
        </label>
        <select
          id="filter-price"
          className="filters__select"
          value={priceRangeId}
          onChange={(e) => onPriceRangeChange(e.target.value)}
          disabled={disabled}
        >
          {PRICE_RANGES.map((r) => (
            <option key={r.id} value={r.id}>
              {r.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}
