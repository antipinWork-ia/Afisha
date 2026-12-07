import { useEffect, useState } from 'react'
import Button from '@mui/material/Button'
import Skeleton from '@mui/material/Skeleton'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'

const ORGANIZERS_URL = 'https://jsonplaceholder.typicode.com/users'

function OrganizersList() {
  const [organizers, setOrganizers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [requestId, setRequestId] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    fetch(ORGANIZERS_URL, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }
        return response.json()
      })
      .then((data) => {
        setOrganizers(data)
        setLoading(false)
      })
      .catch((caught) => {
        if (caught.name === 'AbortError') {
          return
        }
        setError('Не удалось загрузить список организаторов.')
        setLoading(false)
      })

    return () => controller.abort()
  }, [requestId])

  return (
    <Stack component="section" spacing={1.5} aria-label="Организаторы" sx={{ mt: 4 }}>
      <Typography variant="h5" component="h2">
        Организаторы
      </Typography>
      {loading
        ? [0, 1, 2, 3].map((item) => (
            <Skeleton key={item} variant="rounded" height={64} />
          ))
        : null}
      {error ? (
        <Stack spacing={1}>
          <Typography color="error">{error}</Typography>
          <Button
            variant="contained"
            sx={{ alignSelf: 'flex-start' }}
            onClick={() => {
              setOrganizers([])
              setError('')
              setLoading(true)
              setRequestId((current) => current + 1)
            }}
          >
            Повторить
          </Button>
        </Stack>
      ) : null}
      {!loading && !error
        ? organizers.map((organizer) => (
            <Stack
              key={organizer.id}
              direction="row"
              spacing={2}
              sx={{ justifyContent: 'space-between', py: 1, borderBottom: 1, borderColor: 'divider' }}
            >
              <Typography component="span" fontWeight={700}>
                {organizer.name}
              </Typography>
              <Typography component="span" color="text.secondary">
                {organizer.email}
              </Typography>
            </Stack>
          ))
        : null}
    </Stack>
  )
}

export default OrganizersList
