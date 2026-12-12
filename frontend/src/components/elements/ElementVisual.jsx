import './ElementVisual.css'

export default function ElementVisual({
  element,
  language = 'en',
  variant = 'expanded',
  categoryLabel,
}) {
  if (!element) return null

  const displayName =
    language === 'bn'
      ? element.name_bn || element.name_en
      : element.name_en || element.name_bn

  const isCompact = variant === 'compact'

  return (
    <div
      className={`element-visual element-visual-${variant} category-${element.element_category || 'unknown'}`}
    >
      <span className="element-visual-number">
        {element.atomic_number}
      </span>

      <strong className="element-visual-symbol">
        {element.symbol}
      </strong>

      <span className="element-visual-name">
        {displayName}
      </span>

      {!isCompact && categoryLabel && (
        <span className="element-visual-category">
          {categoryLabel}
        </span>
      )}
    </div>
  )
}
