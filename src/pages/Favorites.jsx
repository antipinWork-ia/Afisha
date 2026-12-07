import { useContext } from 'react'
import EventList from '../components/EventList.jsx'
import { FavoritesContext } from '../context/FavoritesContext.jsx'

function Favorites() {
  const { events } = useContext(FavoritesContext)
  const favoriteEvents = events.filter((event) => event.isFavorite)

  return (
    <section>
      <h2>Избранные мероприятия</h2>
      {favoriteEvents.length === 0 ? (
        <p className="empty-state">Избранных пока нет</p>
      ) : (
        <EventList events={favoriteEvents} />
      )}
    </section>
  )
}

export default Favorites
