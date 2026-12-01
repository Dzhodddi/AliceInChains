import { NavLink } from 'react-router'
import { useCart } from '../cart/cartContext.js'
import { BagIcon } from './icons.jsx'
import styles from './CartLink.module.scss'

function CartLink() {
  const { count } = useCart()
  return (
    <NavLink to="/cart" className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}>
      <BagIcon />
      Кошик{' '}
      {count > 0 && (
        <span className={styles.count}>
          {count}
          <span className={styles.hidden}> шт.</span>
        </span>
      )}
    </NavLink>
  )
}

export default CartLink
