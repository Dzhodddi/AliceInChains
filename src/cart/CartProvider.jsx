import { useEffect, useMemo, useReducer } from 'react'
import { CartContext, STORAGE_KEY, cartReducer, readStoredCart } from './cartContext.js'

function CartProvider({ children }) {
  const [items, dispatch] = useReducer(cartReducer, undefined, readStoredCart)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      // private mode or full storage: the cart still works until the tab closes
    }
  }, [items])

  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === STORAGE_KEY) dispatch({ type: 'replace', items: readStoredCart() })
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const cart = useMemo(
    () => ({
      items,
      count: items.reduce((sum, item) => sum + item.qty, 0),
      total: items.reduce((sum, item) => sum + item.qty * item.price, 0),
      add: (item, qty = 1) => dispatch({ type: 'add', item, qty }),
      setQty: (key, qty) => dispatch({ type: 'setQty', key, qty }),
      remove: (key) => dispatch({ type: 'remove', key }),
      clear: () => dispatch({ type: 'clear' }),
    }),
    [items],
  )

  return <CartContext value={cart}>{children}</CartContext>
}

export default CartProvider
