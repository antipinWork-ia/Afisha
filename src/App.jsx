import { useContext, useState } from 'react'
import { Link, Route, Routes } from 'react-router-dom'
import Alert from '@mui/material/Alert'
import AppBar from '@mui/material/AppBar'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogContentText from '@mui/material/DialogContentText'
import DialogTitle from '@mui/material/DialogTitle'
import Snackbar from '@mui/material/Snackbar'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import { FavoritesProvider, FavoritesContext } from './context/FavoritesContext.jsx'
import EventDetails from './pages/EventDetails.jsx'
import Favorites from './pages/Favorites.jsx'
import Home from './pages/Home.jsx'
import './App.css'

function AppShell() {
  const { notice, closeNotice, pendingRemoval, confirmRemoval, cancelRemoval } =
    useContext(FavoritesContext)
  const [dialogEvent, setDialogEvent] = useState(null)
  if (pendingRemoval && dialogEvent?.id !== pendingRemoval.id) {
    setDialogEvent(pendingRemoval)
  }

  return (
    <>
      <AppBar position="static" component="header">
        <Toolbar>
          <Typography variant="h6" component="p" sx={{ flexGrow: 1 }}>
            Afisha
          </Typography>
          <nav>
            <Button color="inherit" component={Link} to="/">
              Главная
            </Button>
            <Button color="inherit" component={Link} to="/favorites">
              Избранное
            </Button>
          </nav>
        </Toolbar>
      </AppBar>
      <Box component="main" className="page">
        <Typography variant="h4" component="h1" gutterBottom>
          Afisha — ближайшие мероприятия
        </Typography>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/events/:id" element={<EventDetails />} />
          <Route path="/favorites" element={<Favorites />} />
        </Routes>
      </Box>
      <Snackbar
        open={Boolean(notice)}
        autoHideDuration={4000}
        onClose={closeNotice}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert severity="success" variant="filled" onClose={closeNotice}>
          {notice}
        </Alert>
      </Snackbar>
      <Dialog open={Boolean(pendingRemoval)} onClose={cancelRemoval}>
        <DialogTitle>Убрать из избранного?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            {dialogEvent
              ? `«${dialogEvent.title}» пропадёт со страницы избранного.`
              : 'Мероприятие пропадёт со страницы избранного.'}
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={cancelRemoval}>Отмена</Button>
          <Button variant="contained" onClick={confirmRemoval}>
            Да
          </Button>
        </DialogActions>
      </Dialog>
    </>
  )
}

function App() {
  return (
    <FavoritesProvider>
      <AppShell />
    </FavoritesProvider>
  )
}

export default App
