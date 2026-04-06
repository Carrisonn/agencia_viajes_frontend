import { useEffect } from 'react'
import { useTestimonialsAPI } from '../hooks/useTestimonialsAPI.jsx'
import { Header } from '../components/Header.jsx'
import { SectionTestimonial } from '../components/SectionTestimonials.jsx'
import { Form } from '../components/Form.jsx'
import { Footer } from '../components/Footer.jsx'

export function Testimonials() {
  const { getTestimonials } = useTestimonialsAPI()

  useEffect(() => {
    getTestimonials({ limit: 6 })
  }, [])

  return (
    <>
      <Header />

      <main className='container'>
        <SectionTestimonial />
        <hr />
        <section>
          <h1>Agrega un testimonial</h1>
          <Form />
        </section>
      </main>

      <Footer />
    </>
  )
}