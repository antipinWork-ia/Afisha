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

function EventCard({ title, date, location, category, description }) {
  return (
    <article className="event-card">
      <p className="event-card__category">{category}</p>
      <h2 className="event-card__title">{title}</h2>
      <p className="event-card__meta">
        <span>{formatDate(date)}</span>
        <span>{location}</span>
      </p>
      <p className="event-card__description">{description}</p>
    </article>
  )
}

export default EventCard
