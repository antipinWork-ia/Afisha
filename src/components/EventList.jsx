import EventCard from './EventCard.jsx'

function EventList({ events, emptyMessage = 'Нет мероприятий', onToggleFavorite }) {
  if (events.length === 0) {
    return <p className="empty-state">{emptyMessage}</p>
  }

  return (
    <section className="event-list" aria-label="Список мероприятий">
      {events.map((event) => (
        <EventCard
          key={event.id}
          id={event.id}
          title={event.title}
          date={event.date}
          location={event.location}
          category={event.category}
          description={event.description}
          isFavorite={event.isFavorite}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </section>
  )
}

export default EventList
