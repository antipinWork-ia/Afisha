import { useState } from 'react'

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
    <form className="event-form" onSubmit={handleSubmit} noValidate>
      <h2>Добавить мероприятие</h2>
      <label htmlFor="event-title">
        Название
        <input
          id="event-title"
          name="title"
          value={form.title}
          onChange={handleChange}
        />
      </label>
      {errors.title ? <p className="field-error">{errors.title}</p> : null}

      <label htmlFor="event-date">
        Дата
        <input
          id="event-date"
          name="date"
          type="date"
          value={form.date}
          onChange={handleChange}
        />
      </label>
      {errors.date ? <p className="field-error">{errors.date}</p> : null}

      <label htmlFor="event-location">
        Место
        <input
          id="event-location"
          name="location"
          value={form.location}
          onChange={handleChange}
        />
      </label>
      {errors.location ? <p className="field-error">{errors.location}</p> : null}

      <label htmlFor="event-category">
        Категория
        <input
          id="event-category"
          name="category"
          value={form.category}
          onChange={handleChange}
        />
      </label>

      <label htmlFor="event-description">
        Описание
        <textarea
          id="event-description"
          name="description"
          rows="3"
          value={form.description}
          onChange={handleChange}
        />
      </label>

      <button type="submit">Добавить</button>
    </form>
  )
}

export default EventForm
