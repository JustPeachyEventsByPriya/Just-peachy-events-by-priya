export const workCategories = [
  [
    "weddings",
    "Weddings"
  ],
  [
    "receptions",
    "Receptions & Engagements"
  ],
  [
    "haldi-mehendis",
    "Haldi/Mehendis"
  ],
  [
    "traditional",
    "Traditional Celebrations"
  ],
  [
    "baby-showers",
    "Baby Showers"
  ],
  [
    "special-events",
    "Corporate & Special Events"
  ],
  [
    "styling",
    "Styling Details"
  ]
] as const

export type WorkCategory = typeof workCategories[number][0]

export function workHref(category?: WorkCategory) {
  return category ? `/work/${category}/` : '/work/'
}

export function readWorkRoute(path: string) {
  const normalized = path.endsWith('/') ? path : path + '/'
  const category = workCategories.find(([id]) => workHref(id) === normalized)?.[0]
  return { isWork: normalized === workHref() || category !== undefined, category }
}
