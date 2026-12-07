import { useContext } from 'react'
import EventList from '../components/EventList.jsx'
import { FavoritesContext } from '../context/FavoritesContext.jsx'

function Favorites() {
  const { events, toggleFavorite } = useContext(FavoritesContext)
  const favoriteEvents = events.filter((event) => event.isFavorite)

  return (
    <section aria-label="Избранные мероприятия">
      <h2>Избранные мероприятия</h2>
      {favoriteEvents.length === 0 ? (
        <p className="empty-state">Избранных пока нет</p>
      ) : (
        <EventList events={favoriteEvents} onToggleFavorite={toggleFavorite} />
      )}
    </section>
  )
}

export default Favorites
