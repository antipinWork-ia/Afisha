import { createContext, useState } from 'react'
import { events as initialEvents } from '../data/events.js'

export const FavoritesContext = createContext(null)

export function FavoritesProvider({ children }) {
  const [events, setEvents] = useState(initialEvents)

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
  }

  return (
    <FavoritesContext.Provider value={{ events, toggleFavorite, addEvent }}>
      {children}
    </FavoritesContext.Provider>
  )
}
