import EventCard from './EventCard.jsx'

function EventList({ events }) {
  if (events.length === 0) {
    return <p className="empty-state">Нет мероприятий</p>
  }

  return (
    <div className="event-list">
      {events.map((event) => (
        <EventCard
          key={event.id}
          title={event.title}
          date={event.date}
          location={event.location}
          category={event.category}
          description={event.description}
        />
      ))}
    </div>
  )
}

export default EventList
