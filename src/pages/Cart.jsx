import { useRef, useState } from 'react'
import { Link } from 'react-router'
import { DELIVERY, MAX_QTY, formatPrice, useCart } from '../cart/cartContext.js'
import { shopSections } from '../navigation.js'
import CheckoutForm from '../components/CheckoutForm.jsx'
import { Minus, Plus } from '../components/icons.jsx'
import styles from './Cart.module.scss'

const plural = new Intl.PluralRules('uk')
const ITEM_WORDS = { one: 'товар', few: 'товари', many: 'товарів', other: 'товару' }

function details(item) {
  if (item.kind === 'ticket') return 'Електронний квиток'
  if (item.kind === 'album') return `Альбом, ${item.variantLabel}`
  return item.variantLabel ? `Мерч, розмір ${item.variantLabel}` : 'Мерч'
}

function ShopLinks() {
  return (
    <ul className={styles.links}>
      {shopSections.map((section) => (
        <li key={section.path}>
          <Link to={section.path}>{section.label}</Link>
        </li>
      ))}
    </ul>
  )
}

function OrderDone({ order }) {
  return (
    <section className={styles.done}>
      <p className={styles.number}>Замовлення {order.number}</p>
      <h1 ref={(node) => node?.focus()} tabIndex={-1}>
        Дякуємо, {order.name}!
      </h1>
      <p>
        {order.count} {ITEM_WORDS[plural.select(order.count)]} на суму {formatPrice(order.total)}.{' '}
        {order.delivery ? `Доставка: ${DELIVERY[order.delivery].label}.` : ''} Підтвердження
        {order.hasTickets ? ' і квитки' : ''} надішлемо на {order.email}.
      </p>
      <p>Продовжити покупки:</p>
      <ShopLinks />
    </section>
  )
}

function Cart() {
  const cart = useCart()
  const [order, setOrder] = useState(null)
  const listTitleRef = useRef(null)
  const needsDelivery = cart.items.some((item) => item.kind !== 'ticket')
  const hasTickets = cart.items.some((item) => item.kind === 'ticket')

  const remove = (key) => {
    cart.remove(key)
    listTitleRef.current?.focus()
  }

  const clear = () => {
    if (window.confirm('Видалити всі товари з кошика?')) cart.clear()
  }

  const placeOrder = (values) => {
    setOrder({
      number: `AIC-${Date.now().toString(36).toUpperCase().slice(-6)}`,
      name: values.name.trim(),
      email: values.email.trim(),
      count: cart.count,
      total: cart.total,
      delivery: needsDelivery ? values.delivery : null,
      hasTickets,
    })
    cart.clear()
  }

  if (order) return <OrderDone order={order} />

  if (cart.items.length === 0) {
    return (
      <>
        <h1>Кошик</h1>
        <p>У кошику поки нічого немає. Загляньте в магазин:</p>
        <ShopLinks />
      </>
    )
  }

  return (
    <>
      <h1>Кошик</h1>
      <div className={styles.layout}>
        <section aria-labelledby="cart-items">
          <h2 id="cart-items" ref={listTitleRef} tabIndex={-1} className={styles.listTitle}>
            {cart.count} {ITEM_WORDS[plural.select(cart.count)]}
          </h2>
          <ul className={styles.items}>
            {cart.items.map((item) => (
              <li key={item.key} className={styles.item}>
                <div className={styles.info}>
                  <h3 className={styles.title}>{item.title}</h3>
                  <p className={styles.details}>
                    {details(item)} · {formatPrice(item.price)}
                  </p>
                </div>
                <div className={styles.qty} role="group" aria-label={`Кількість: ${item.title}`}>
                  <button
                    type="button"
                    aria-label="Менше"
                    aria-disabled={item.qty <= 1}
                    onClick={() => cart.setQty(item.key, item.qty - 1)}
                  >
                    <Minus size={16} />
                  </button>
                  <output aria-live="polite">{item.qty}</output>
                  <button
                    type="button"
                    aria-label="Більше"
                    aria-disabled={item.qty >= MAX_QTY}
                    onClick={() => cart.setQty(item.key, item.qty + 1)}
                  >
                    <Plus size={16} />
                  </button>
                </div>
                <p className={styles.lineTotal}>{formatPrice(item.price * item.qty)}</p>
                <button type="button" className={styles.remove} onClick={() => remove(item.key)}>
                  Видалити<span className={styles.hidden}>: {item.title}</span>
                </button>
              </li>
            ))}
          </ul>
          <div className={styles.summary}>
            <button type="button" className={styles.clear} onClick={clear}>
              Очистити кошик
            </button>
            <p className={styles.total}>
              Разом <strong>{formatPrice(cart.total)}</strong>
            </p>
          </div>
        </section>

        <CheckoutForm total={cart.total} needsDelivery={needsDelivery} hasTickets={hasTickets} onOrder={placeOrder} />
      </div>
    </>
  )
}

export default Cart
