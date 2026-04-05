import React from 'react'
import { Link } from 'react-router-dom'

const CardFilmComponent = ({ film }) => {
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
    <div className="card-film">
      <div className="card-film-image">
        <img 
          src={film.image || 'https://via.placeholder.com/400x250/6b4e3a/ffffff?text=Studio+Ghibli'} 
          alt={film.title}
        />
      </div>
      <div className="card-film-content">
        <h3 className="film-title">{film.title}</h3>
        <div className="film-meta">
          <span className="film-date">📅 {formatDate(film.release_date)}</span>
          {film.rt_score && <span className="film-score">⭐ {film.rt_score}</span>}
        </div>
        <p className="film-description">
          {getShortDescription(film.description)}
        </p>
        <Link to={`/films/${film.id}`} className="film-button">
          Lihat Detail →
        </Link>
      </div>
    </div>
  )
}

export default CardFilmComponent