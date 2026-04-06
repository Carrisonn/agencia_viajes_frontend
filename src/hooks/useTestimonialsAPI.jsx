import { useTestimonialStore } from '../store/testimonialStore'
import { config } from '../config/config.js'

export function useTestimonialsAPI() {
  const setTestimonials = useTestimonialStore(state => state.setTestimonials)
  const setApiTestimonialsMessage = useTestimonialStore(state => state.setApiTestimonialsMessage)
  const setIsLoading = useTestimonialStore(state => state.setIsLoading)

  const getTestimonials = async ({ limit = 3 }) => {
    setIsLoading(true)

    const API_URL = `${import.meta.env.VITE_API_URL}/testimonials?limit=${limit}`

    try {
      const response = await fetch(API_URL)
      if (!response.ok) return setApiTestimonialsMessage('Vaya... parece que hubo un problema al obtener los testimoniales, lo sentimos, inténtelo más tarde')

      const { testimonials } = await response.json()

      setTestimonials(testimonials)
    } catch (error) {
      // console.log(error)
      setApiTestimonialsMessage('Vaya... parece que hubo un problema al obtener los testimoniales, lo sentimos, inténtelo más tarde')
    } finally {
      setIsLoading(false)
    }
  }

  const createTestimonial = async data => {
    setIsLoading(true)

    const { API_URL, CONFIG } = config(data)

    try {
      const response = await fetch(API_URL, CONFIG)
      if (response.status === 500) return setApiTestimonialsMessage('En estos momentos no es posible crear su testimonial, por favor, inténtelo más tarde')

      const { message } = await response.json()

      setApiTestimonialsMessage(message)
    } catch (error) {
      // console.log(error)
      setApiTestimonialsMessage('Vaya... parece que hubo un problema al crear su testimonial, lo sentimos, inténtelo más tarde')
    } finally {
      setIsLoading(false)
    }
  }

  return {
    getTestimonials,
    createTestimonial
  }
}