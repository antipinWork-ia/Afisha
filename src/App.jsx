import { useState } from 'react'
import { events as initialEvents } from './data/events.js'
import EventForm from './components/EventForm.jsx'
import EventList from './components/EventList.jsx'
import OrganizersList from './components/OrganizersList.jsx'
import './App.css'

function App() {
  const [events, setEvents] = useState(initialEvents)
  const [filter, setFilter] = useState('all')

  function toggleFavorite(id) {
    setEvents((current) =>
      current.map((event) =>
        event.id === id ? { ...event, isFavorite: !event.isFavorite } : event,
      ),
    )
  }

  function addEvent(draft) {
    setEvents((current) => {
      const nextId = current.reduce((maxId, event) => Math.max(maxId, event.id), 0) + 1
      return [...current, { id: nextId, ...draft, isFavorite: false }]
    })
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
    <div className="page">
      <header className="page__header">
        <p className="page__brand">Afisha</p>
        <h1>Afisha — ближайшие мероприятия</h1>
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
      </header>
      <main>
        <EventForm onAddEvent={addEvent} />
        <EventList
          events={filteredEvents}
          emptyMessage={emptyMessage}
          onToggleFavorite={toggleFavorite}
        />
        <OrganizersList />
      </main>
    </div>
  )
}

export default App
