import { useEffect, useState } from 'react'

const ORGANIZERS_URL = 'https://jsonplaceholder.typicode.com/users'

function OrganizersList() {
  const [organizers, setOrganizers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [requestId, setRequestId] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    setLoading(true)
    setError('')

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
    <section className="organizers">
      <h2>Организаторы</h2>
      {loading ? <p className="organizers__status">Загрузка...</p> : null}
      {error ? (
        <div className="organizers__error">
          <p>{error}</p>
          <button type="button" onClick={() => setRequestId((current) => current + 1)}>
            Повторить
          </button>
        </div>
      ) : null}
      {!loading && !error ? (
        <ul className="organizers__list">
          {organizers.map((organizer) => (
            <li key={organizer.id}>
              <strong>{organizer.name}</strong>
              <span>{organizer.email}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  )
}

export default OrganizersList
