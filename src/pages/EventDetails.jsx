import { useContext } from 'react'
import { Link as RouterLink, useParams } from 'react-router-dom'
import Button from '@mui/material/Button'
import Link from '@mui/material/Link'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { FavoritesContext } from '../context/FavoritesContext.jsx'
import { formatDate } from '../utils/formatDate.js'

function EventDetails() {
  const { id } = useParams()
  const { events, toggleFavorite } = useContext(FavoritesContext)
  const event = events.find((item) => item.id === Number(id))

  if (!event) {
    return (
      <Stack spacing={2}>
        <Typography>Мероприятие не найдено</Typography>
        <Link component={RouterLink} to="/">
          К списку
        </Link>
      </Stack>
    )
  }

  const favoriteLabel = event.isFavorite
    ? `Убрать «${event.title}» из избранного`
    : `Добавить «${event.title}» в избранное`

  return (
    <Stack component="section" spacing={2} aria-label="Карточка мероприятия">
      <Link component={RouterLink} to="/" sx={{ alignSelf: 'flex-start' }}>
        К списку
      </Link>
      <Typography variant="overline" color="primary">
        {event.category}
      </Typography>
      <Typography variant="h5" component="h2">
        {event.title}
        {event.isFavorite ? ' ★ В избранном' : ''}
      </Typography>
      <Stack component="dl" spacing={1.5} sx={{ m: 0 }}>
        <div>
          <Typography component="dt" variant="body2" color="text.secondary">
            Номер
          </Typography>
          <Typography component="dd">{event.id}</Typography>
        </div>
        <div>
          <Typography component="dt" variant="body2" color="text.secondary">
            Дата
          </Typography>
          <Typography component="dd">{formatDate(event.date)}</Typography>
        </div>
        <div>
          <Typography component="dt" variant="body2" color="text.secondary">
            Место
          </Typography>
          <Typography component="dd">{event.location}</Typography>
        </div>
        <div>
          <Typography component="dt" variant="body2" color="text.secondary">
            Категория
          </Typography>
          <Typography component="dd">{event.category}</Typography>
        </div>
        <div>
          <Typography component="dt" variant="body2" color="text.secondary">
            Описание
          </Typography>
          <Typography component="dd">{event.description}</Typography>
        </div>
        <div>
          <Typography component="dt" variant="body2" color="text.secondary">
            Избранное
          </Typography>
          <Typography component="dd">{event.isFavorite ? 'Да' : 'Нет'}</Typography>
        </div>
      </Stack>
      <Button
        variant={event.isFavorite ? 'outlined' : 'contained'}
        aria-pressed={event.isFavorite}
        aria-label={favoriteLabel}
        onClick={() => toggleFavorite(event.id)}
        sx={{ alignSelf: 'flex-start' }}
      >
        {event.isFavorite ? 'Убрать из избранного' : 'В избранное'}
      </Button>
    </Stack>
  )
}

export default EventDetails
