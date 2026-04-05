import React from 'react'
import NavbarComponent from '../components/NavbarComponent'
import FooterComponent from '../components/FooterComponent'

const About = () => {
  return (
    <>
      <NavbarComponent />
      <div className="page-header">
        <div className="container">
          <h1>Tentang Studio Ghibli</h1>
          <p>Sejarah dan informasi tentang Studio Ghibli</p>
        </div>
      </div>
      <div className="container">
        <div style={{ maxWidth: '800px', margin: '0 auto', paddingBottom: '60px' }}>
          <section style={{ marginBottom: '40px', background: 'white', padding: '30px', borderRadius: '12px' }}>
            <h2 style={{ color: '#6b4e3a', marginBottom: '20px' }}>Studio Ghibli</h2>
            <p>Studio Ghibli adalah studio animasi Jepang yang terkenal dengan film-film animasi berkualitas tinggi. Didirikan pada tahun 1985 oleh Hayao Miyazaki dan Isao Takahata.</p>
          </section>
        </div>
      </div>
      <FooterComponent />
    </>
  )
}

export default About