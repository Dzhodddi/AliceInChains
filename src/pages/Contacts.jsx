import MapEmbed from '../components/MapEmbed.jsx'
import ContactForm from '../components/ContactForm.jsx'
import styles from './Contacts.module.scss'

const HOURS = [
  { days: 'Понеділок – п’ятниця', time: '11:00 – 20:00' },
  { days: 'Субота', time: '12:00 – 18:00' },
  { days: 'Неділя', time: 'вихідний' },
]

function Contacts() {
  return (
    <>
      <h1>Контакти</h1>
      <p className={styles.lead}>
        Питання про замовлення, квитки чи сам сайт — пишіть через форму або на пошту. Замовлення із самовивозом
        забирайте в касі біля Палацу спорту.
      </p>

      <div className={styles.layout}>
        <section className={styles.info} aria-labelledby="pickup-title">
          <h2 id="pickup-title" className={styles.heading}>
            Каса та пункт видачі
          </h2>
          <address className={styles.address}>
            Палац спорту, Спортивна площа, 1
            <br />
            Київ, 01023
          </address>

          <dl className={styles.hours}>
            {HOURS.map((row) => (
              <div key={row.days}>
                <dt>{row.days}</dt>
                <dd>{row.time}</dd>
              </div>
            ))}
          </dl>

          <ul className={styles.channels}>
            <li>
              <span>Email</span>
              <a href="mailto:shop@aic-fans.example">shop@aic-fans.example</a>
            </li>
            <li>
              <span>Телефон</span>
              <a href="tel:+380440000000">+380 44 000 00 00</a>
            </li>
          </ul>

          <MapEmbed lat={50.4385} lon={30.5217} title="Мапа: Палац спорту, Київ" />
        </section>

        <ContactForm />
      </div>
    </>
  )
}

export default Contacts
