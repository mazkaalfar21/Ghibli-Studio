import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import NavbarComponent from '../components/NavbarComponent'
import BannerComponent from '../components/BannerComponent'
import CardFilmComponent from '../components/CardFilmComponent'
import LoadingComponent from '../components/LoadingComponent'
import FooterComponent from '../components/FooterComponent'
import api from '../middleware/api'

const Home = () => {
  const [latestFilms, setLatestFilms] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchFilms = async () => {
      try {
        const films = await api.getAllFilms()
        setLatestFilms(films.slice(0, 3))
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
      <BannerComponent />
      <section className="featured-section">
        <div className="container">
          <div className="section-header">
            <h2>Film Terbaru</h2>
            <Link to="/films" className="view-all">Lihat Semua →</Link>
          </div>
          {loading ? <LoadingComponent /> : (
            <div className="films-grid">
              {latestFilms.map((film) => (
                <CardFilmComponent key={film.id} film={film} />
              ))}
            </div>
          )}
        </div>
      </section>
      <FooterComponent />
    </>
  )
}

export default Home