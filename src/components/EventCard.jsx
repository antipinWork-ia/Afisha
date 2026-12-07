import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { FavoritesContext } from '../context/FavoritesContext.jsx'
import { formatDate } from '../utils/formatDate.js'

function EventCard({ id, title, date, location, category, description }) {
  const { events, toggleFavorite } = useContext(FavoritesContext)
  const isFavorite = events.find((event) => event.id === id)?.isFavorite ?? false

  return (
    <article className={`event-card${isFavorite ? ' event-card--favorite' : ''}`}>
      <Link className="event-card__link" to={`/events/${id}`}>
        <p className="event-card__category">{category}</p>
        <h2 className="event-card__title">
          {title}
          {isFavorite ? <span className="event-card__badge">★ В избранном</span> : null}
        </h2>
        <p className="event-card__meta">
          <span>{formatDate(date)}</span>
          <span>{location}</span>
        </p>
        <p className="event-card__description">{description}</p>
      </Link>
      <button type="button" onClick={() => toggleFavorite(id)}>
        {isFavorite ? 'Убрать из избранного' : 'В избранное'}
      </button>
    </article>
  )
}

export default EventCard
