import React from 'react'
import { Link } from 'react-router-dom'

const BannerComponent = () => {
  return (
    <section className="banner">
      <div className="container">
        <div className="banner-content">
          <h1 className="banner-title">
            Temukan Keajaiban<br />
            <span>Studio Ghibli</span>
          </h1>
          <p className="banner-subtitle">
            Jelajahi berbagai event menarik dan film-film legendaris dari Studio Ghibli
          </p>
          <div className="banner-buttons">
            <Link to="/events" className="btn btn-primary">Lihat Event</Link>
            <Link to="/films" className="btn btn-secondary">Daftar Film</Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default BannerComponent