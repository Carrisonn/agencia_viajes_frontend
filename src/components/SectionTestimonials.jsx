import { useTestimonialStore } from '../store/testimonialStore.js'
import { useTestimonialsAPI } from '../hooks/useTestimonialsAPI.jsx'
import { TestimonialCard } from './TestimonialCard.jsx'

export function SectionTestimonial() {
  const { isLoading } = useTestimonialsAPI()
  const testimonials = useTestimonialStore(state => state.testimonials)

  return (
    <section>
      <h1>Testimoniales</h1>

      <div className="grid">
        {
          isLoading || testimonials.length === 0
            ? <p>cardando...</p> // todo: mejorar el loader
            : testimonials.map(testimonial => <TestimonialCard testimonial={testimonial} key={testimonial.id} />)
        }
      </div>
    </section>
  )
}