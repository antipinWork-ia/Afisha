import { useContext } from 'react'
import Typography from '@mui/material/Typography'
import EventList from '../components/EventList.jsx'
import { FavoritesContext } from '../context/FavoritesContext.jsx'

function Favorites() {
  const { events, toggleFavorite } = useContext(FavoritesContext)
  const favoriteEvents = events.filter((event) => event.isFavorite)

  return (
    <section aria-label="Избранные мероприятия">
      <Typography variant="h5" component="h2" gutterBottom>
        Избранные мероприятия
      </Typography>
      {favoriteEvents.length === 0 ? (
        <Typography className="empty-state" component="p">
          Избранных пока нет
        </Typography>
      ) : (
        <EventList events={favoriteEvents} onToggleFavorite={toggleFavorite} />
      )}
    </section>
  )
}

export default Favorites
