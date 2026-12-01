import { createContext, useContext } from 'react'

export const CartContext = createContext(null)

export const STORAGE_KEY = 'aic-cart'
export const MAX_QTY = 10

export const itemKey = ({ kind, id, variant }) => [kind, id, variant].filter(Boolean).join(':')

const priceFormat = new Intl.NumberFormat('uk-UA', { style: 'currency', currency: 'UAH', maximumFractionDigits: 0 })
export const formatPrice = (value) => priceFormat.format(value)

export const DELIVERY = {
  nova: { label: 'Нова пошта', note: 'У відділення, 2–3 дні. Доставку оплачуєте перевізнику.' },
  pickup: { label: 'Самовивіз у Києві', note: 'Безкоштовно, у касі біля Палацу спорту.' },
}

export function cartReducer(items, action) {
  switch (action.type) {
    case 'add': {
      const key = itemKey(action.item)
      const existing = items.find((item) => item.key === key)
      if (existing) {
        return items.map((item) =>
          item.key === key ? { ...item, qty: Math.min(item.qty + action.qty, MAX_QTY) } : item,
        )
      }
      return [...items, { ...action.item, key, qty: Math.min(action.qty, MAX_QTY) }]
    }
    case 'setQty':
      return items.map((item) =>
        item.key === action.key ? { ...item, qty: Math.min(Math.max(action.qty, 1), MAX_QTY) } : item,
      )
    case 'remove':
      return items.filter((item) => item.key !== action.key)
    case 'clear':
      return []
    case 'replace':
      return action.items
    default:
      return items
  }
}

export function readStoredCart() {
  try {
    const items = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
    return Array.isArray(items) ? items.filter((item) => item?.key && item.qty > 0 && item.price >= 0) : []
  } catch {
    return []
  }
}

export function useCart() {
  const cart = useContext(CartContext)
  if (!cart) throw new Error('useCart must be used inside <CartProvider>')
  return cart
}
