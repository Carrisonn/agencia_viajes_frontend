import styles from './TestimonialCard.module.css'

export function TestimonialCard({ testimonial }) {
  const { message, name } = testimonial

  return (
    <div className={`card ${styles.testimonial_card}`}>
      <p className='text-center'>{message}</p>
      <small>{name}</small>
    </div>
  )
}