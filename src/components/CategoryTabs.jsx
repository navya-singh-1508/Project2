import { CATEGORY_TABS } from '../constants/filters'

export default function CategoryTabs({ activeId, onChange, disabled = false }) {
  return (
    <div
      className="category-tabs"
      role="tablist"
      aria-label="Product categories"
    >
      {CATEGORY_TABS.map((tab) => {
        const selected = tab.id === activeId
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={selected}
            className={`category-tabs__btn${selected ? ' category-tabs__btn--active' : ''}`}
            onClick={() => onChange(tab.id)}
            disabled={disabled}
          >
            {tab.label}
          </button>
        )
      })}
    </div>
  )
}
