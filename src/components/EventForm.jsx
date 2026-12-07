import { useState } from 'react'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'

const emptyForm = {
  title: '',
  date: '',
  location: '',
  category: '',
  description: '',
}

function EventForm({ onAddEvent }) {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})

  function handleChange(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = {}

    if (form.title.trim().length <= 3) {
      nextErrors.title = 'Название не должно быть пустым и должно быть длиннее 3 символов.'
    }
    if (!form.date) {
      nextErrors.date = 'Укажите дату мероприятия.'
    }
    if (!form.location.trim()) {
      nextErrors.location = 'Укажите место проведения.'
    }

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      return
    }

    onAddEvent({
      title: form.title.trim(),
      date: form.date,
      location: form.location.trim(),
      category: form.category.trim() || 'Другое',
      description: form.description.trim() || 'Описание появится позже.',
    })
    setForm(emptyForm)
  }

  return (
    <Stack component="form" spacing={2} onSubmit={handleSubmit} noValidate sx={{ mb: 3 }}>
      <Typography variant="h5" component="h2">
        Добавить мероприятие
      </Typography>
      <TextField
        id="event-title"
        name="title"
        label="Название"
        value={form.title}
        onChange={handleChange}
        error={Boolean(errors.title)}
        helperText={errors.title || ' '}
        fullWidth
      />
      <TextField
        id="event-date"
        name="date"
        label="Дата"
        type="date"
        value={form.date}
        onChange={handleChange}
        error={Boolean(errors.date)}
        helperText={errors.date || ' '}
        slotProps={{ inputLabel: { shrink: true } }}
        fullWidth
      />
      <TextField
        id="event-location"
        name="location"
        label="Место"
        value={form.location}
        onChange={handleChange}
        error={Boolean(errors.location)}
        helperText={errors.location || ' '}
        fullWidth
      />
      <TextField
        id="event-category"
        name="category"
        label="Категория"
        value={form.category}
        onChange={handleChange}
        fullWidth
      />
      <TextField
        id="event-description"
        name="description"
        label="Описание"
        value={form.description}
        onChange={handleChange}
        multiline
        minRows={3}
        fullWidth
      />
      <Button type="submit" variant="contained" sx={{ alignSelf: 'flex-start' }}>
        Добавить
      </Button>
    </Stack>
  )
}

export default EventForm
