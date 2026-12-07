import { Link, Route, Routes } from 'react-router-dom'
import { FavoritesProvider } from './context/FavoritesContext.jsx'
import EventDetails from './pages/EventDetails.jsx'
import Favorites from './pages/Favorites.jsx'
import Home from './pages/Home.jsx'
import './App.css'

function App() {
  return (
    <FavoritesProvider>
      <div className="page">
        <header className="page__header">
          <p className="page__brand">Afisha</p>
          <h1>Afisha — ближайшие мероприятия</h1>
          <nav className="nav">
            <Link to="/">Главная</Link>
            <Link to="/favorites">Избранное</Link>
          </nav>
        </header>
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/events/:id" element={<EventDetails />} />
            <Route path="/favorites" element={<Favorites />} />
          </Routes>
        </main>
      </div>
    </FavoritesProvider>
  )
}

export default App
