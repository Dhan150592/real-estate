/** Stored/API values are PascalCase; labels are for UI. */
export const PROPERTY_CATEGORY_OPTIONS = [
  { value: 'Villa', label: 'Villa' },
  { value: 'Apartment', label: 'Apartment' },
  { value: 'Land', label: 'Land' },
  { value: 'IndividualHouse', label: 'Individual House' },
  { value: 'Bungalow', label: 'Bungalow' },
  { value: 'IndependentHouse', label: 'Independent House' },
  { value: 'BuilderFloor', label: 'Builder Floor' },
  { value: 'FarmHouse', label: 'Farm House' },
  { value: 'Commercial', label: 'Commercial' },
]

export const DEFAULT_PROPERTY_CATEGORY = 'Villa'

export function formatCategoryLabel(value) {
  if (value == null || value === '') return ''
  const found = PROPERTY_CATEGORY_OPTIONS.find((o) => o.value === value)
  if (found) return found.label
  return String(value).replace(/([a-z])([A-Z])/g, '$1 $2')
}
