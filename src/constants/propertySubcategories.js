export const PROPERTY_SUBCATEGORY_OPTIONS = ['1 BHK', '2 BHK', '3 BHK', '4 BHK', '5 BHK', 'NA']

/** Public listing/details: hide Type entirely when NA is selected (no label, no value). */
export function shouldShowSubCategoryOnSite(subCategory) {
  if (subCategory == null) return false
  const s = String(subCategory).trim()
  if (!s) return false
  return s.toUpperCase() !== 'NA'
}
