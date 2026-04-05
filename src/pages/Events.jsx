import React, { useState, useEffect } from 'react'
import NavbarComponent from '../components/NavbarComponent'
import CardEventComponent from '../components/CardEventComponent'
import LoadingComponent from '../components/LoadingComponent'
import FooterComponent from '../components/FooterComponent'
import api from '../middleware/api'

const Events = () => {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const data = await api.getAllFilms()
        setEvents(data)
      } catch (error) {
        console.error('Error fetching events:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchEvents()
  }, [])

  return (
    <>
      <NavbarComponent />
      <div className="page-header">
        <div className="container">
          <h1>Event Studio Ghibli</h1>
          <p>Kumpulan event dan film dari Studio Ghibli</p>
        </div>
      </div>
      <div className="container">
        {loading ? <LoadingComponent /> : (
          <div className="events-grid">
            {events.map((event) => (
              <CardEventComponent key={event.id} event={event} />
            ))}
          </div>
        )}
      </div>
      <FooterComponent />
    </>
  )
}

export default Events