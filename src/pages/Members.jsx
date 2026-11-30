import { Link } from 'react-router'
import useJson from '../hooks/useJson.js'
import DataState from '../components/DataState.jsx'
import styles from './Members.module.scss'

const EAGER_CARDS = 2

function MemberCard({ member, eager }) {
  const { photo } = member
  return (
    <li>
      <Link to={`/members/${member.id}`} className={styles.card}>
        <img
          className={styles.photo}
          style={{ backgroundColor: photo.color }}
          src={photo.src}
          srcSet={photo.src2x ? `${photo.src} 1x, ${photo.src2x} 2x` : undefined}
          width="400"
          height="500"
          alt=""
          loading={eager ? 'eager' : 'lazy'}
          fetchPriority={eager ? 'high' : 'auto'}
          decoding="async"
        />
        <h3 className={styles.name}>{member.nameUk}</h3>
        <p className={styles.role}>{member.role}</p>
        <p className={styles.years}>{member.years}</p>
      </Link>
    </li>
  )
}

function Members() {
  const { data: members, loading, error, reload } = useJson('/data/members.json')
  const current = members?.filter((member) => member.active) ?? []
  const former = members?.filter((member) => !member.active) ?? []

  return (
    <>
      <h1>Учасники</h1>
      <p>Хто грав в Alice in Chains від заснування 1987 року до сьогодні.</p>

      <DataState
        loading={loading}
        error={error}
        loadingText="Завантажуємо учасників…"
        errorText="Не вдалося завантажити учасників"
        onRetry={reload}
      />

      {members && (
        <>
          <section className={styles.section} aria-labelledby="members-current">
            <h2 id="members-current">Нинішній склад</h2>
            <ul className={styles.grid}>
              {current.map((member, i) => (
                <MemberCard key={member.id} member={member} eager={i < EAGER_CARDS} />
              ))}
            </ul>
          </section>

          <section className={styles.section} aria-labelledby="members-former">
            <h2 id="members-former">Колишні учасники</h2>
            <ul className={styles.grid}>
              {former.map((member) => (
                <MemberCard key={member.id} member={member} />
              ))}
            </ul>
          </section>
        </>
      )}
    </>
  )
}

export default Members
