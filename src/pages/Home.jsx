import { useContext, useMemo, useState } from 'react'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import EventForm from '../components/EventForm.jsx'
import EventList from '../components/EventList.jsx'
import OrganizersList from '../components/OrganizersList.jsx'
import { FavoritesContext } from '../context/FavoritesContext.jsx'

function Home() {
  const { events, addEvent, toggleFavorite } = useContext(FavoritesContext)
  const [filter, setFilter] = useState('all')

  function handleAddEvent(draft) {
    addEvent(draft)
    setFilter('all')
  }

  const categories = useMemo(
    () => [...new Set(events.map((event) => event.category))],
    [events],
  )
  const filteredEvents = useMemo(
    () =>
      events.filter((event) => {
        if (filter === 'all') {
          return true
        }
        if (filter === 'favorites') {
          return event.isFavorite
        }
        return event.category === filter
      }),
    [events, filter],
  )
  const emptyMessage =
    events.length === 0 ? 'Нет мероприятий' : 'Нет мероприятий по этому фильтру'

  return (
    <section aria-label="Ближайшие мероприятия">
      <Typography color="text.secondary" sx={{ mb: 2 }}>
        Показано: {filteredEvents.length} из {events.length}
      </Typography>
      <Stack
        direction="row"
        spacing={1}
        useFlexGap
        role="group"
        aria-label="Фильтры мероприятий"
        sx={{ mb: 3, flexWrap: 'wrap' }}
      >
        <Button
          variant={filter === 'all' ? 'contained' : 'outlined'}
          onClick={() => setFilter('all')}
        >
          Все
        </Button>
        <Button
          variant={filter === 'favorites' ? 'contained' : 'outlined'}
          onClick={() => setFilter('favorites')}
        >
          Избранное
        </Button>
        {categories.map((category) => (
          <Button
            key={category}
            variant={filter === category ? 'contained' : 'outlined'}
            onClick={() => setFilter(category)}
          >
            {category}
          </Button>
        ))}
      </Stack>
      <EventForm onAddEvent={handleAddEvent} />
      <EventList
        events={filteredEvents}
        emptyMessage={emptyMessage}
        onToggleFavorite={toggleFavorite}
      />
      <OrganizersList />
    </section>
  )
}

export default Home
