export const navigation = [
  { label: 'Головна', path: '/' },
  {
    label: 'Гурт',
    children: [
      { label: 'Історія', path: '/history' },
      { label: 'Учасники', path: '/members' },
    ],
  },
  {
    label: 'Музика',
    children: [{ label: 'Дискографія', path: '/discography' }],
  },
  {
    label: 'Медіа',
    children: [{ label: 'Галерея', path: '/gallery' }],
  },
]

function decodeSegment(segment) {
  try {
    return decodeURIComponent(segment)
  } catch {
    return null
  }
}

export function findTrail(pathname, items = navigation, parents = []) {
  for (const item of items) {
    if (item.children) {
      const trail = findTrail(pathname, item.children, [...parents, { label: item.label }])
      if (trail) return trail
      continue
    }
    if (item.path === '/') continue
    if (pathname === item.path) return [...parents, item]
    if (pathname.startsWith(`${item.path}/`)) {
      const rest = pathname.slice(item.path.length + 1)
      if (!rest) return [...parents, item]
      const label = rest.includes('/') ? null : decodeSegment(rest)
      if (label) return [...parents, item, { label }]
    }
  }
  return null
}
