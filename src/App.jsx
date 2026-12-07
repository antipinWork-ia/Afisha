import { events } from './data/events.js'
import EventList from './components/EventList.jsx'
import './App.css'

function App() {
  return (
    <div className="page">
      <header className="page__header">
        <p className="page__brand">Afisha</p>
        <h1>Afisha — ближайшие мероприятия</h1>
        <p className="page__count">Всего мероприятий: {events.length}</p>
      </header>
      <main>
        <EventList events={events} />
      </main>
    </div>
  )
}

export default App
