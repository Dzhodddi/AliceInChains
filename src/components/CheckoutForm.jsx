import { Link } from 'react-router'
import useForm from '../hooks/useForm.js'
import { DELIVERY, formatPrice } from '../cart/cartContext.js'
import TextField from './TextField.jsx'
import styles from './CheckoutForm.module.scss'

const INITIAL = { name: '', phone: '', email: '', delivery: 'nova', city: '', branch: '' }
const PHONE = /^(\+?38)?0\d{9}$/
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(values, needsDelivery) {
  const errors = {}
  if (values.name.trim().length < 2) errors.name = 'Вкажіть ім’я та прізвище.'
  if (!values.phone.trim()) errors.phone = 'Вкажіть номер телефону.'
  else if (!PHONE.test(values.phone.replace(/[\s()-]/g, ''))) errors.phone = 'Номер має виглядати як +380 67 123 45 67.'
  if (!values.email.trim()) errors.email = 'Вкажіть email.'
  else if (!EMAIL.test(values.email.trim())) errors.email = 'Перевірте email, наприклад name@example.com.'
  if (needsDelivery && values.delivery === 'nova') {
    if (!values.city.trim()) errors.city = 'Вкажіть місто.'
    if (!/^\d{1,5}$/.test(values.branch.trim())) errors.branch = 'Вкажіть номер відділення цифрами.'
  }
  return errors
}

function CheckoutForm({ total, needsDelivery, hasTickets, onOrder }) {
  const form = useForm(INITIAL, (values) => validate(values, needsDelivery))
  const delivery = form.field('delivery')

  return (
    <form className={styles.form} onSubmit={form.handleSubmit(onOrder)} noValidate aria-labelledby="checkout-title">
      <h2 id="checkout-title">Оформлення</h2>

      <TextField label="Ім’я та прізвище" autoComplete="name" {...form.field('name')} />
      <TextField label="Телефон" type="tel" autoComplete="tel" placeholder="+380 67 123 45 67" {...form.field('phone')} />
      <TextField
        label="Email"
        type="email"
        autoComplete="email"
        hint={hasTickets ? 'Сюди надійдуть електронні квитки.' : undefined}
        {...form.field('email')}
      />

      {needsDelivery && (
        <fieldset className={styles.delivery}>
          <legend>Доставка</legend>
          {Object.entries(DELIVERY).map(([id, option]) => (
            <label key={id} className={styles.option}>
              <input type="radio" name="delivery" value={id} checked={delivery.value === id} onChange={delivery.onChange} />
              <strong>{option.label}</strong>
              <span className={styles.note}>{option.note}</span>
            </label>
          ))}
        </fieldset>
      )}

      {needsDelivery && delivery.value === 'pickup' && (
        <p className={styles.pickup}>
          Адреса й години роботи каси — на сторінці <Link to="/contacts">«Контакти»</Link>.
        </p>
      )}

      {needsDelivery && delivery.value === 'nova' && (
        <div className={styles.row}>
          <TextField label="Місто" autoComplete="address-level2" {...form.field('city')} />
          <TextField label="Відділення" inputMode="numeric" placeholder="№" {...form.field('branch')} />
        </div>
      )}

      <button type="submit" className={styles.submit}>
        Підтвердити замовлення · {formatPrice(total)}
      </button>
      <p className={styles.payment}>Оплата при отриманні, онлайн-оплати на сайті немає.</p>
    </form>
  )
}

export default CheckoutForm
