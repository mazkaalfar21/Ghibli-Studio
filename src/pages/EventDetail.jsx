import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import NavbarComponent from '../components/NavbarComponent'
import LoadingComponent from '../components/LoadingComponent'
import FooterComponent from '../components/FooterComponent'
import api from '../middleware/api'

const EventDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [event, setEvent] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchEventDetail()
  }, [id])

  const fetchEventDetail = async () => {
    try {
      setLoading(true)
      const data = await api.getFilmById(id)
      setEvent(data)
      setError(null)
    } catch (err) {
      setError('Gagal memuat detail event')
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
      
      <div className="event-detail-page">
        <div className="container">
          <button onClick={() => navigate(-1)} className="back-btn">
            ← Kembali
          </button>

          {event && (
            <div className="event-detail">
              <div className="event-detail-header">
                <h1>{event.title}</h1>
                <div className="event-detail-meta">
                  <span>📅 {formatDate(event.release_date)}</span>
                  {event.rt_score && <span>⭐ Rating: {event.rt_score}</span>}
                  {event.director && <span>🎬 Sutradara: {event.director}</span>}
                  {event.producer && <span>🎭 Produser: {event.producer}</span>}
                </div>
              </div>

              <div className="event-detail-content">
                <div className="event-detail-image">
                  <img 
                    src={event.image || 'https://via.placeholder.com/600x400/6b4e3a/ffffff?text=Studio+Ghibli'} 
                    alt={event.title}
                  />
                </div>
                <div className="event-detail-info">
                  <h2>Sinopsis</h2>
                  <p>{event.description}</p>
                  
                  {event.original_title && (
                    <div className="info-item">
                      <strong>Judul Asli:</strong> {event.original_title}
                    </div>
                  )}
                  
                  {event.original_title_romanised && (
                    <div className="info-item">
                      <strong>Judul Romanisasi:</strong> {event.original_title_romanised}
                    </div>
                  )}
                  
                  {event.running_time && (
                    <div className="info-item">
                      <strong>Durasi:</strong> {event.running_time} menit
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

export default EventDetail