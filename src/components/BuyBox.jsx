import { useId, useState } from 'react'
import { MAX_QTY, formatPrice, useCart } from '../cart/cartContext.js'
import styles from './BuyBox.module.scss'

function BuyBox({ kind, id, title, variants, variantLabel = 'Варіант', disabled = false }) {
  const cart = useCart()
  const uid = useId()
  const [variantId, setVariantId] = useState(variants[0].id)
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(null)
  const variant = variants.find((item) => item.id === variantId) ?? variants[0]

  const add = (e) => {
    e.preventDefault()
    cart.add({ kind, id, variant: variant.id, title, variantLabel: variant.label, price: variant.price }, qty)
    setAdded(`${title}${variants.length > 1 ? `, ${variant.label}` : ''} × ${qty}`)
  }

  return (
    <form className={styles.box} onSubmit={add} aria-labelledby={`${uid}-title`}>
      <h2 id={`${uid}-title`} className={styles.heading}>
        Купити
      </h2>

      {variants.length > 1 && (
        <fieldset className={styles.variants}>
          <legend>{variantLabel}</legend>
          {variants.map((option) => (
            <label key={option.id} className={styles.variant}>
              <input
                type="radio"
                name={`${uid}-variant`}
                value={option.id}
                checked={option.id === variant.id}
                onChange={() => setVariantId(option.id)}
              />
              <span>{option.label}</span>
              <span className={styles.price}>{formatPrice(option.price)}</span>
            </label>
          ))}
        </fieldset>
      )}

      <div className={styles.row}>
        <label className={styles.qty}>
          Кількість
          <input
            type="number"
            min="1"
            max={MAX_QTY}
            value={qty}
            onChange={(e) => setQty(Math.min(Math.max(Number(e.target.value) || 1, 1), MAX_QTY))}
          />
        </label>
        <p className={styles.total}>{formatPrice(variant.price * qty)}</p>
      </div>

      <button type="submit" className={styles.add} disabled={disabled}>
        {disabled ? 'Немає в наявності' : 'Додати в кошик'}
      </button>

      <p className={styles.status} role="status">
        {added && `Додано в кошик: ${added}. Усього в кошику: ${cart.count}.`}
      </p>
    </form>
  )
}

export default BuyBox
