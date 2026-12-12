const scientistModules = import.meta.glob(
  '../../../chemistry-data/scientist-guides/scientists/*.json',
  { eager: true, import: 'default' },
)

export const scientistGuides = Object.values(scientistModules).sort(
  (a, b) => a.name_en.localeCompare(b.name_en),
)

export function getScientistById(scientistId) {
  return scientistGuides.find(
    (scientist) => scientist.scientist_id === scientistId,
  ) ?? null
}
