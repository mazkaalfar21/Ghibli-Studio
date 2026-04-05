import React from 'react'
import { Link } from 'react-router-dom'

const CardEventComponent = ({ event }) => {
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' }
    return new Date(dateString).toLocaleDateString('id-ID', options)
  }

  const getShortDescription = (description) => {
    if (description.length > 120) {
      return `${description.substring(0, 120)}...`
    }
    return description
  }

  return (
    <div className="card-event">
      <div className="card-event-image">
        <img 
          src={event.image || 'https://via.placeholder.com/400x250/6b4e3a/ffffff?text=Event+Ghibli'} 
          alt={event.title}
        />
      </div>
      <div className="card-event-content">
        <h3 className="event-title">{event.title}</h3>
        <div className="event-meta">
          <span className="event-date">📅 {formatDate(event.release_date)}</span>
          {event.director && <span className="event-director">🎬 {event.director}</span>}
        </div>
        <p className="event-description">
          {getShortDescription(event.description)}
        </p>
        <Link to={`/events/${event.id}`} className="event-button">
          Lihat Detail →
        </Link>
      </div>
    </div>
  )
}

export default CardEventComponent