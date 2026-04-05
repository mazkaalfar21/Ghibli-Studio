import React, { useState, useEffect } from 'react'
import NavbarComponent from '../components/NavbarComponent'
import CardFilmComponent from '../components/CardFilmComponent'
import LoadingComponent from '../components/LoadingComponent'
import FooterComponent from '../components/FooterComponent'
import api from '../middleware/api'

const Films = () => {
  const [films, setFilms] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchFilms = async () => {
      try {
        const data = await api.getAllFilms()
        setFilms(data)
      } catch (error) {
        console.error('Error fetching films:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchFilms()
  }, [])

  return (
    <>
      <NavbarComponent />
      <div className="page-header">
        <div className="container">
          <h1>Daftar Film Ghibli</h1>
          <p>Koleksi lengkap film-film Studio Ghibli</p>
        </div>
      </div>
      <div className="container">
        {loading ? <LoadingComponent /> : (
          <div className="films-grid">
            {films.map((film) => (
              <CardFilmComponent key={film.id} film={film} />
            ))}
          </div>
        )}
      </div>
      <FooterComponent />
    </>
  )
}

export default Films