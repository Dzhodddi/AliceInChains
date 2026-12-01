import { useState } from 'react'
import { formatPrice, useCart } from '../cart/cartContext.js'
import { SelectField } from './ListToolbar.jsx'
import styles from './QuickAdd.module.scss'

function QuickAdd({ kind, id, title, variants, variantLabel = 'Варіант', disabled = false, disabledText = 'Немає в наявності' }) {
  const cart = useCart()
  const [variantId, setVariantId] = useState(variants[0].id)
  const variant = variants.find((item) => item.id === variantId) ?? variants[0]
  const inCart = cart.items.reduce((sum, item) => (item.kind === kind && item.id === id ? sum + item.qty : sum), 0)
  const samePrice = variants.every((item) => item.price === variants[0].price)

  const add = (e) => {
    e.preventDefault()
    cart.add({ kind, id, variant: variant.id, title, variantLabel: variant.label, price: variant.price })
  }

  return (
    <form className={styles.form} onSubmit={add}>
      {variants.length > 1 && (
        <SelectField
          label={variantLabel}
          value={variant.id}
          onChange={setVariantId}
          options={variants.map((option) => ({
            value: option.id,
            label: samePrice ? option.label : `${option.label} — ${formatPrice(option.price)}`,
          }))}
        />
      )}
      <button type="submit" className={styles.add} disabled={disabled}>
        {disabled ? disabledText : 'У кошик'}
        <span className={styles.hidden}>: {title}</span>
      </button>
      <p className={styles.status} role="status">
        {inCart > 0 && `У кошику: ${inCart}`}
      </p>
    </form>
  )
}

export default QuickAdd
