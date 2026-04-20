import { HiOutlineSearch } from 'react-icons/hi'

export default function SearchBar({
  id = 'product-search',
  value,
  onChange,
  placeholder = 'Search by product name…',
  disabled = false,
}) {
  return (
    <div className="search-bar">
      <label htmlFor={id} className="visually-hidden">
        Search products
      </label>
      <HiOutlineSearch className="search-bar__icon" aria-hidden />
      <input
        id={id}
        type="search"
        className="search-bar__input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        autoComplete="off"
        spellCheck="false"
      />
    </div>
  )
}
