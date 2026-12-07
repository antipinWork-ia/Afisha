import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import EventCard from './EventCard.jsx'

function EventList({ events, emptyMessage = 'Нет мероприятий', onToggleFavorite }) {
  if (events.length === 0) {
    return (
      <Typography className="empty-state" component="p">
        {emptyMessage}
      </Typography>
    )
  }

  return (
    <Stack component="section" spacing={2} aria-label="Список мероприятий">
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
    </Stack>
  )
}

export default EventList
