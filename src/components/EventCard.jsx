import { memo } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardActions from '@mui/material/CardActions'
import CardContent from '@mui/material/CardContent'
import Link from '@mui/material/Link'
import Typography from '@mui/material/Typography'
import { formatDate } from '../utils/formatDate.js'

function EventCard({
  id,
  title,
  date,
  location,
  category,
  description,
  isFavorite,
  onToggleFavorite,
}) {
  const favoriteLabel = isFavorite
    ? `Убрать «${title}» из избранного`
    : `Добавить «${title}» в избранное`

  return (
    <Card
      component="article"
      variant="outlined"
      sx={{ borderLeft: 4, borderLeftColor: 'primary.main' }}
    >
      <CardContent>
        <Typography variant="overline" color="primary">
          {category}
        </Typography>
        <Typography variant="h6" component="h2">
          <Link component={RouterLink} to={`/events/${id}`} color="inherit" underline="hover">
            {title}
          </Link>
          {isFavorite ? (
            <Typography component="span" color="primary" sx={{ ml: 1, fontSize: '0.85rem' }}>
              ★ В избранном
            </Typography>
          ) : null}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          {formatDate(date)} · {location}
        </Typography>
        <Typography sx={{ mt: 1 }}>{description}</Typography>
      </CardContent>
      <CardActions>
        <Button
          variant={isFavorite ? 'outlined' : 'contained'}
          aria-pressed={isFavorite}
          aria-label={favoriteLabel}
          onClick={() => onToggleFavorite(id)}
        >
          {isFavorite ? 'Убрать из избранного' : 'В избранное'}
        </Button>
      </CardActions>
    </Card>
  )
}

export default memo(EventCard)
