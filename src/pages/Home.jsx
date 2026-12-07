import { useContext, useState } from 'react'
import EventForm from '../components/EventForm.jsx'
import EventList from '../components/EventList.jsx'
import OrganizersList from '../components/OrganizersList.jsx'
import { FavoritesContext } from '../context/FavoritesContext.jsx'

function Home() {
  const { events, addEvent } = useContext(FavoritesContext)
  const [filter, setFilter] = useState('all')

  function handleAddEvent(draft) {
    addEvent(draft)
    setFilter('all')
  }

  const categories = [...new Set(events.map((event) => event.category))]
  const filteredEvents = events.filter((event) => {
    if (filter === 'all') {
      return true
    }
    if (filter === 'favorites') {
      return event.isFavorite
    }
    return event.category === filter
  })
  const emptyMessage =
    events.length === 0 ? 'Нет мероприятий' : 'Нет мероприятий по этому фильтру'

  return (
    <>
      <p className="page__count">
        Показано: {filteredEvents.length} из {events.length}
      </p>
      <div className="filters">
        <button
          type="button"
          className={filter === 'all' ? 'is-active' : undefined}
          onClick={() => setFilter('all')}
        >
          Все
        </button>
        <button
          type="button"
          className={filter === 'favorites' ? 'is-active' : undefined}
          onClick={() => setFilter('favorites')}
        >
          Избранное
        </button>
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={filter === category ? 'is-active' : undefined}
            onClick={() => setFilter(category)}
          >
            {category}
          </button>
        ))}
      </div>
      <EventForm onAddEvent={handleAddEvent} />
      <EventList events={filteredEvents} emptyMessage={emptyMessage} />
      <OrganizersList />
    </>
  )
}

export default Home
