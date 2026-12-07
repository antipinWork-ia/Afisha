import { useContext } from 'react'
import { Link, useParams } from 'react-router-dom'
import { FavoritesContext } from '../context/FavoritesContext.jsx'
import { formatDate } from '../utils/formatDate.js'

function EventDetails() {
  const { id } = useParams()
  const { events, toggleFavorite } = useContext(FavoritesContext)
  const event = events.find((item) => item.id === Number(id))

  if (!event) {
    return (
      <section className="details">
        <p className="empty-state">Мероприятие не найдено</p>
        <Link to="/">К списку</Link>
      </section>
    )
  }

  return (
    <section className="details">
      <Link to="/">К списку</Link>
      <p className="event-card__category">{event.category}</p>
      <h2>
        {event.title}
        {event.isFavorite ? <span className="event-card__badge">★ В избранном</span> : null}
      </h2>
      <dl className="details__list">
        <div>
          <dt>Номер</dt>
          <dd>{event.id}</dd>
        </div>
        <div>
          <dt>Дата</dt>
          <dd>{formatDate(event.date)}</dd>
        </div>
        <div>
          <dt>Место</dt>
          <dd>{event.location}</dd>
        </div>
        <div>
          <dt>Категория</dt>
          <dd>{event.category}</dd>
        </div>
        <div>
          <dt>Описание</dt>
          <dd>{event.description}</dd>
        </div>
        <div>
          <dt>Избранное</dt>
          <dd>{event.isFavorite ? 'Да' : 'Нет'}</dd>
        </div>
      </dl>
      <button type="button" onClick={() => toggleFavorite(event.id)}>
        {event.isFavorite ? 'Убрать из избранного' : 'В избранное'}
      </button>
    </section>
  )
}

export default EventDetails
