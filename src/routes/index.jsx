import { createBrowserRouter } from 'react-router-dom'
import Home from '../pages/Home'
import Events from '../pages/Events'
import EventDetail from '../pages/EventDetail'
import Films from '../pages/Films'
import FilmDetail from '../pages/FilmDetail'
import About from '../pages/About'

const router = createBrowserRouter([
  { path: '/', element: <Home /> },
  { path: '/events', element: <Events /> },
  { path: '/events/:id', element: <EventDetail /> },
  { path: '/films', element: <Films /> },
  { path: '/films/:id', element: <FilmDetail /> },
  { path: '/about', element: <About /> },
])

export default router