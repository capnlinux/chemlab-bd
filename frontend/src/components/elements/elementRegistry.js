const elementModules = import.meta.glob(
  '../../../../chemistry-data/periodic-table/elements/element-*.json',
  { eager: true, import: 'default' },
)

const profileModules = import.meta.glob(
  '../../../../chemistry-data/periodic-table/profiles/element-*-profile.json',
  { eager: true, import: 'default' },
)

const elements = Object.values(elementModules).sort(
  (a, b) => a.atomic_number - b.atomic_number,
)

const profiles = Object.values(profileModules).reduce((result, profile) => {
  result[profile.element_id] = profile
  return result
}, {})

const categoryLabels = {
  alkali_metal: 'Alkali metal',
  alkaline_earth_metal: 'Alkaline earth metal',
  transition_metal: 'Transition metal',
  post_transition_metal: 'Post-transition metal',
  metalloid: 'Metalloid',
  reactive_nonmetal: 'Reactive nonmetal',
  halogen: 'Halogen',
  noble_gas: 'Noble gas',
  lanthanoid: 'Lanthanoid',
  actinoid: 'Actinoid',
}

const categoryLabelsBn = {
  alkali_metal: 'ক্ষার ধাতু',
  alkaline_earth_metal: 'মৃৎক্ষার ধাতু',
  transition_metal: 'অবস্থান্তর ধাতু',
  post_transition_metal: 'পরবর্তী অবস্থান্তর ধাতু',
  metalloid: 'উপধাতু',
  reactive_nonmetal: 'বিক্রিয়াশীল অধাতু',
  halogen: 'হ্যালোজেন',
  noble_gas: 'নিষ্ক্রিয় গ্যাস',
  lanthanoid: 'ল্যান্থানয়েড',
  actinoid: 'অ্যাক্টিনয়েড',
}

const categoryOrder = Object.keys(categoryLabels)

function getCategoryLabel(category, language = 'en') {
  if (language === 'bn') {
    return categoryLabelsBn[category] || categoryLabels[category] || category
  }

  return categoryLabels[category] || category
}


export {
  elements,
  profiles,
  categoryLabels,
  categoryOrder,
  getCategoryLabel,
}

export function getElementBySymbol(symbol) {
  const normalized = String(symbol || "").trim().toLowerCase()
  return elements.find(
    (element) => element.symbol.toLowerCase() === normalized
  ) || null
}

export function getElementById(elementId) {
  return elements.find((element) => element.element_id === elementId) || null
}
