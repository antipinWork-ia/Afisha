import { createContext, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { events as initialEvents } from '../data/events.js'

export const FavoritesContext = createContext(null)

export function FavoritesProvider({ children }) {
  const [events, setEvents] = useState(initialEvents)
  const [notice, setNotice] = useState('')
  const [pendingRemoval, setPendingRemoval] = useState(null)
  const eventsRef = useRef(events)
  useEffect(() => {
    eventsRef.current = events
  }, [events])

  const toggleFavorite = useCallback((id) => {
    const event = eventsRef.current.find((item) => item.id === id)
    if (!event) {
      return
    }
    if (event.isFavorite) {
      setPendingRemoval(event)
      return
    }
    setEvents((current) =>
      current.map((item) => (item.id === id ? { ...item, isFavorite: true } : item)),
    )
    setNotice('Добавлено в избранное')
  }, [])

  const confirmRemoval = useCallback(() => {
    setPendingRemoval((pending) => {
      if (!pending) {
        return null
      }
      setEvents((current) =>
        current.map((item) =>
          item.id === pending.id ? { ...item, isFavorite: false } : item,
        ),
      )
      setNotice('Убрано из избранного')
      return null
    })
  }, [])

  const cancelRemoval = useCallback(() => {
    setPendingRemoval(null)
  }, [])

  const addEvent = useCallback((draft) => {
    setEvents((current) => {
      const nextId = current.reduce((maxId, event) => Math.max(maxId, event.id), 0) + 1
      return [...current, { id: nextId, ...draft, isFavorite: false }]
    })
    setNotice('Мероприятие добавлено')
  }, [])

  const closeNotice = useCallback(() => {
    setNotice('')
  }, [])

  const value = useMemo(
    () => ({
      events,
      toggleFavorite,
      addEvent,
      notice,
      closeNotice,
      pendingRemoval,
      confirmRemoval,
      cancelRemoval,
    }),
    [
      events,
      toggleFavorite,
      addEvent,
      notice,
      closeNotice,
      pendingRemoval,
      confirmRemoval,
      cancelRemoval,
    ],
  )

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
}
