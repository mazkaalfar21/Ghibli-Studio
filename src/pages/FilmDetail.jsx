import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import NavbarComponent from '../components/NavbarComponent'
import LoadingComponent from '../components/LoadingComponent'
import FooterComponent from '../components/FooterComponent'
import api from '../middleware/api'

const FilmDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [film, setFilm] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchFilmDetail()
  }, [id])

  const fetchFilmDetail = async () => {
    try {
      setLoading(true)
      const data = await api.getFilmById(id)
      setFilm(data)
      setError(null)
    } catch (err) {
      setError('Gagal memuat detail film')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' }
    return new Date(dateString).toLocaleDateString('id-ID', options)
  }

  if (loading) {
    return (
      <>
        <NavbarComponent />
        <LoadingComponent />
        <FooterComponent />
      </>
    )
  }

  if (error) {
    return (
      <>
        <NavbarComponent />
        <div className="container" style={{ textAlign: 'center', padding: '100px 0' }}>
          <h2 style={{ color: '#dc3545' }}>{error}</h2>
          <button onClick={() => navigate(-1)} className="btn btn-primary" style={{ marginTop: '20px' }}>
            Kembali
          </button>
        </div>
        <FooterComponent />
      </>
    )
  }

  return (
    <>
      <NavbarComponent />
      
      <div className="film-detail-page">
        <div className="container">
          <button onClick={() => navigate(-1)} className="back-btn">
            ← Kembali
          </button>

          {film && (
            <div className="film-detail">
              <div className="film-detail-header">
                <h1>{film.title}</h1>
                <div className="film-detail-meta">
                  <span>📅 {formatDate(film.release_date)}</span>
                  {film.rt_score && <span>⭐ Rating: {film.rt_score}</span>}
                  {film.director && <span>🎬 Sutradara: {film.director}</span>}
                  {film.producer && <span>🎭 Produser: {film.producer}</span>}
                </div>
              </div>

              <div className="film-detail-content">
                <div className="film-detail-image">
                  <img 
                    src={film.image || 'https://via.placeholder.com/600x400/6b4e3a/ffffff?text=Studio+Ghibli'} 
                    alt={film.title}
                  />
                </div>
                <div className="film-detail-info">
                  <h2>Sinopsis</h2>
                  <p>{film.description}</p>
                  
                  {film.original_title && (
                    <div className="info-item">
                      <strong>Judul Asli:</strong> {film.original_title}
                    </div>
                  )}
                  
                  {film.original_title_romanised && (
                    <div className="info-item">
                      <strong>Judul Romanisasi:</strong> {film.original_title_romanised}
                    </div>
                  )}
                  
                  {film.running_time && (
                    <div className="info-item">
                      <strong>Durasi:</strong> {film.running_time} menit
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      
      <FooterComponent />
    </>
  )
}

export default FilmDetail