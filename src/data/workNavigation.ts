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
    "birthdays",
    "Birthdays"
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
  return category ? '#/work/' + category : '#/work'
}

export function readWorkRoute(hash: string) {
  const parts = hash.split('/')
  const category = workCategories.find(([id]) => id === parts[2])?.[0]
  return { isWork: parts[0] === '#' && parts[1] === 'work', category }
}
