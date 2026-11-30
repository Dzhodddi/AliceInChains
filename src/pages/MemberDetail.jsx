import { Link, useParams } from 'react-router'
import useJson from '../hooks/useJson.js'
import DataState from '../components/DataState.jsx'
import { useBreadcrumbLabel } from '../breadcrumbLabel.js'
import NotFound from './NotFound.jsx'
import styles from './MemberDetail.module.scss'

const fullDate = new Intl.DateTimeFormat('uk', { day: 'numeric', month: 'long', year: 'numeric' })

function formatDate(date) {
  const [year, month, day] = date.split('-').map(Number)
  return fullDate.format(new Date(year, month - 1, day))
}

function MemberDetail() {
  const { id } = useParams()
  const { data: members, loading, error, reload } = useJson('/data/members.json')
  const member = members?.find((item) => item.id === id)
  useBreadcrumbLabel(member?.nameUk ?? (members ? 'Не знайдено' : null))

  if (loading || error) {
    return (
      <DataState
        loading={loading}
        error={error}
        loadingText="Завантажуємо учасника…"
        errorText="Не вдалося завантажити дані про учасника"
        onRetry={reload}
      />
    )
  }
  if (!member) {
    return (
      <NotFound
        title="Учасника не знайдено"
        text="Такого учасника немає в нашому списку. Подивіться весь склад на сторінці «Учасники»."
      />
    )
  }

  const { photo } = member

  return (
    <article className={styles.member}>
      <img
        className={styles.photo}
        style={{ backgroundColor: photo.color }}
        src={photo.src}
        srcSet={photo.src2x ? `${photo.src} 1x, ${photo.src2x} 2x` : undefined}
        width="400"
        height="500"
        alt={member.nameUk}
        fetchPriority="high"
      />

      <div className={styles.info}>
        <h1 className={styles.name}>{member.nameUk}</h1>
        <p className={styles.original} lang="en">
          {member.name}
        </p>

        <dl className={styles.facts}>
          <dt>Роль у гурті</dt>
          <dd>{member.role}</dd>
          <dt>Роки в гурті</dt>
          <dd>{member.years}</dd>
          <dt>Народився</dt>
          <dd>
            <time dateTime={member.born}>{formatDate(member.born)}</time>
          </dd>
          {member.died && (
            <>
              <dt>Помер</dt>
              <dd>
                <time dateTime={member.died}>{formatDate(member.died)}</time>
              </dd>
            </>
          )}
        </dl>

        <p className={styles.bio}>{member.bio}</p>

        <p className={styles.credit}>
          Фото: {photo.author}.{' '}
          {photo.licenseUrl ? <a href={photo.licenseUrl}>{photo.license}</a> : photo.license}.{' '}
          <a href={photo.source}>Сторінка фото на Wikimedia Commons</a>
        </p>

        <Link to="/members" className={styles.back}>
          Усі учасники
        </Link>
      </div>
    </article>
  )
}

export default MemberDetail
