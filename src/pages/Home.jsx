import { useEffect } from 'react'
import { useTravelAPI } from '../hooks/useTravelAPI.jsx'
import { useTestimonialsAPI } from '../hooks/useTestimonialsAPI.jsx'
import { Header } from '../components/Header.jsx'
import { SectionAboutUs } from '../components/SectionAboutUs.jsx'
import { SectionNextTravels } from '../components/SectionNextTravels.jsx'
import { SectionDiscount } from '../components/SectionDiscount.jsx'
import { SectionTestimonial } from '../components/SectionTestimonials.jsx'
import { Footer } from '../components/Footer.jsx'
import styles from './Home.module.css'

export function Home() {
  const { getTravels } = useTravelAPI()
  const { getTestimonials } = useTestimonialsAPI()

  useEffect(() => {
    getTravels({ limit: 3 })
    getTestimonials({ limit: 3 })
  }, [])

  return (
    <>
      <Header isHome={true} />

      <div className={styles.hero}>
        <h1>Rio de Janerio</h1>
        <p>aventura</p>
      </div>

      <main className='container'>
        <SectionAboutUs />
        <hr />
        <SectionNextTravels />
        <SectionDiscount />
        <hr />
        <SectionTestimonial />
      </main>

      <Footer />
    </>
  )
}