import { createContext, useCallback, useMemo, useState } from 'react'
import { events as initialEvents } from '../data/events.js'

export const FavoritesContext = createContext(null)

export function FavoritesProvider({ children }) {
  const [events, setEvents] = useState(initialEvents)

  const toggleFavorite = useCallback((id) => {
    setEvents((current) =>
      current.map((event) =>
        event.id === id ? { ...event, isFavorite: !event.isFavorite } : event,
      ),
    )
  }, [])

  const addEvent = useCallback((draft) => {
    setEvents((current) => {
      const nextId = current.reduce((maxId, event) => Math.max(maxId, event.id), 0) + 1
      return [...current, { id: nextId, ...draft, isFavorite: false }]
    })
  }, [])

  const value = useMemo(
    () => ({ events, toggleFavorite, addEvent }),
    [events, toggleFavorite, addEvent],
  )

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
}
