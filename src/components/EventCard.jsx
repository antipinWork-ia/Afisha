function formatDate(value) {
  const date = new Date(`${value}T00:00:00`)
  if (Number.isNaN(date.getTime())) {
    return value
  }
  return new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date)
}

function EventCard({
  id,
  title,
  date,
  location,
  category,
  description,
  isFavorite,
  onToggleFavorite,
}) {
  return (
    <article className={`event-card${isFavorite ? ' event-card--favorite' : ''}`}>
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
      <button type="button" onClick={() => onToggleFavorite(id)}>
        {isFavorite ? 'Убрать из избранного' : 'В избранное'}
      </button>
    </article>
  )
}

export default EventCard
