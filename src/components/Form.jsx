import { useForm } from '../hooks/useForm.jsx'
import { useTestimonialStore } from '../store/testimonialStore.js'
import styles from './Form.module.css'
import { Toast } from './Toast.jsx'

export function Form() {
  const {
    nameInput,
    emailInput,
    messageTextarea,
    handleSubmit,
    handleNameChange,
    handleEmailChange,
    handleMessageChange
  } = useForm()

  const apiTestimonialsMessage = useTestimonialStore(state => state.apiTestimonialsMessage)
  const isLoading = useTestimonialStore(state => state.isLoading)

  const notAllowed = isLoading ? 'not-allowed' : ''

  return (
    <>
      {apiTestimonialsMessage && <Toast message={apiTestimonialsMessage} />}

      <form method='POST' onSubmit={handleSubmit}>
        <div className={styles.form_field}>
          <label htmlFor="name">Nombre</label>
          <input
            type='text'
            id='name'
            placeholder='Tu Nombre'
            onChange={handleNameChange}
            value={nameInput}
            required
            autoComplete='off'
          />
        </div>

        <div className={styles.form_field}>
          <label htmlFor="email">Email</label>
          <input
            type='email'
            id='email'
            placeholder='ejemplo@ejemplo.com'
            onChange={handleEmailChange}
            value={emailInput}
            required
            autoComplete='off'
          />
        </div>

        <div className={styles.form_field}>
          <label htmlFor='message'>Mensaje</label>
          <textarea
            name='message'
            id='message'
            rows={3}
            placeholder='Mi experiencia ha sido...'
            onChange={handleMessageChange}
            value={messageTextarea}
            required
            autoComplete='off'
          >
          </textarea>
        </div>

        <button disabled={isLoading} type='submit' className={`btn ${notAllowed}`}>Enviar</button>
      </form>
    </>
  )
}