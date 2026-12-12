import { useMemo, useState } from 'react'
import './PeriodicTable.css'
import ElementDetails from '../elements/ElementDetails'
import ElementVisual from '../elements/ElementVisual'
import {
  elements,
  profiles,
  categoryOrder,
  getCategoryLabel,
} from '../elements/elementRegistry'

function getPosition(element) {
  if (element.atomic_number >= 57 && element.atomic_number <= 71) {
    return {
      gridColumn: element.atomic_number - 54,
      gridRow: 8,
    }
  }

  if (element.atomic_number >= 89 && element.atomic_number <= 103) {
    return {
      gridColumn: element.atomic_number - 86,
      gridRow: 9,
    }
  }

  if (element.group && element.period) {
    return {
      gridColumn: element.group,
      gridRow: element.period,
    }
  }

  return {}
}

function ElementCard({ element, selected, onSelect, language = 'en' }) {
  const displayName =
    language === 'bn' ? element.name_bn || element.name_en : element.name_en

  return (
    <button
      type="button"
      className={`element-card category-${element.element_category} ${
        selected ? 'selected' : ''
      }`}
      style={getPosition(element)}
      onClick={() => onSelect(element)}
      aria-label={`${displayName}, ${element.symbol}, atomic number ${element.atomic_number}`}
      aria-pressed={selected}
    >
      <ElementVisual
        element={element}
        language={language}
        variant="compact"
      />
    </button>
  )
}



export default function PeriodicTable({ language = 'en' }) {
  const isBn = language === 'bn'
  const pageLabels = {
    eyebrow: isBn ? 'রসায়ন রেফারেন্স' : 'CHEMISTRY REFERENCE',
    title: isBn ? 'মৌলের পর্যায় সারণি' : 'Periodic Table of Elements',
    subtitle: isBn
      ? 'পর্যায় সারণির ১১৮টি পরিচিত মৌল অন্বেষণ করুন।'
      : 'Explore all 118 known chemical elements.',
    elements: isBn ? 'মৌল' : 'Elements',
    searchPlaceholder: isBn
      ? 'মৌলের নাম, প্রতীক বা পারমাণবিক সংখ্যা দিয়ে খুঁজুন...'
      : 'Search by element name, symbol or atomic number...',
    clear: isBn ? 'মুছুন' : 'Clear',
    showing: isBn ? 'দেখানো হচ্ছে' : 'Showing',
    of: isBn ? 'এর মধ্যে' : 'of',
    categories: isBn ? 'মৌলের শ্রেণিবিভাগ' : 'Element categories',
    lanthanoids: isBn ? 'ল্যান্থানয়েড' : 'Lanthanoids',
    actinoids: isBn ? 'অ্যাক্টিনয়েড' : 'Actinoids',
    tableLabel: isBn ? 'পর্যায় সারণি' : 'Periodic table',
  }

  const [selectedElement, setSelectedElement] = useState(null)
  const [search, setSearch] = useState('')

  const filteredElements = useMemo(() => {
    const query = search.trim().toLowerCase()

    if (!query) return elements

    return elements.filter((element) =>
      [
        element.name_en,
        element.name_bn,
        element.symbol,
        String(element.atomic_number),
      ].some((value) => String(value || '').toLowerCase().includes(query)),
    )
  }, [search])

  const visibleNumbers = new Set(
    filteredElements.map((element) => element.atomic_number),
  )

  return (
    <div className="periodic-page">
      <header className="periodic-header">
        <div>
          <p className="eyebrow">{pageLabels.eyebrow}</p>
          <h1>{pageLabels.title}</h1>
          <p>{pageLabels.subtitle}</p>
        </div>
        <div className="periodic-total">
          <strong>{elements.length}</strong>
          <span>{pageLabels.elements}</span>
        </div>
      </header>

      <div className="periodic-toolbar">
        <label className="periodic-search">
          <span>⌕</span>
          <input
            type="search"
            placeholder={pageLabels.searchPlaceholder}
            value={search}
            onChange={(event) => {
              setSearch(event.target.value)
              setSelectedElement(null)
            }}
          />
          {search && (
            <button
              type="button"
              onClick={() => {
                setSearch('')
                setSelectedElement(null)
              }}
            >
              {pageLabels.clear}
            </button>
          )}
        </label>
        <span className="search-count">
          {pageLabels.showing} {filteredElements.length} {pageLabels.of} {elements.length} {pageLabels.elements}
        </span>
      </div>

      <div className="periodic-layout">
        <section className="periodic-main" aria-label={pageLabels.tableLabel}>
          <div className="periodic-grid">
            {elements.map((element) => (
              <div
                key={element.element_id}
                className={`element-slot ${
                  visibleNumbers.has(element.atomic_number) ? '' : 'filtered-out'
                }`}
                style={getPosition(element)}
              >
                <ElementCard
                  element={element}
                  language={language}
                  selected={selectedElement?.element_id === element.element_id}
                  onSelect={setSelectedElement}
                />
              </div>
            ))}

            <div className="series-label lanthanoid-label">
              {pageLabels.lanthanoids}
            </div>
            <div className="series-label actinoid-label">
              {pageLabels.actinoids}
            </div>
          </div>

          <div className="category-legend">
            <h3>{pageLabels.categories}</h3>
            <div className="legend-items">
              {categoryOrder.map((category) => (
                <div className="legend-item" key={category}>
                  <span className={`legend-dot category-${category}`} />
                  {getCategoryLabel(category, language)}
                </div>
              ))}
            </div>
          </div>
        </section>

        <ElementDetails
          element={selectedElement}
          profile={selectedElement ? profiles[selectedElement.element_id] : null}
          categoryLabel={
            selectedElement
              ? getCategoryLabel(selectedElement.element_category, language)
              : ''
          }
          onClose={() => setSelectedElement(null)}
          language={language}
        />
      </div>
    </div>
  )
}
