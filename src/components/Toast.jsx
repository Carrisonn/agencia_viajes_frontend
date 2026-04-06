import { useEffect } from 'react'
import Swal from 'sweetalert2'
import { useTestimonialStore } from '../store/testimonialStore.js'

const toast = Swal.mixin({
  toast: true,
  position: 'top',
  showConfirmButton: false,
  timer: 6000,
  padding: '0.5rem',
  background: '#15b9d5',
  color: '#fff',
})

export function Toast({ message }) {
  const setApiTestimonialsMessage = useTestimonialStore(state => state.setApiTestimonialsMessage)

  useEffect(() => {
    setApiTestimonialsMessage('')

    toast.fire({ title: `<p>${message}</p>` })
  }, [message])

  return null
}