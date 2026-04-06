import { useState } from 'react';
import { validateData } from '../validations/validations.js'
import { useTestimonialsAPI } from './useTestimonialsAPI.jsx';
import { useTestimonialStore } from '../store/testimonialStore.js';

export function useForm() {
  const { createTestimonial } = useTestimonialsAPI()
  const setApiTestimonialsMessage = useTestimonialStore(state => state.setApiTestimonialsMessage)

  const [nameInput, setNameInput] = useState('')
  const [emailInput, setEmailInput] = useState('')
  const [messageTextarea, setMessageTextarea] = useState('')

  const handleSubmit = event => {
    event.preventDefault()

    const { isValidData, validationError } = validateData(nameInput, emailInput, messageTextarea)
    if (!isValidData) return setApiTestimonialsMessage(validationError)

    const name = nameInput.trim().replace(/\b\w/g, character => character.toLocaleUpperCase())
    const email = emailInput.toLocaleLowerCase()
    const message = messageTextarea.trim().replace(/^\w/, character => character.toLocaleUpperCase())

    createTestimonial({ name, email, message })
    setNameInput('')
    setEmailInput('')
    setMessageTextarea('')
  }

  const handleNameChange = event => {
    setNameInput(event.target.value)
  }

  const handleEmailChange = event => {
    setEmailInput(event.target.value)
  }

  const handleMessageChange = event => {
    setMessageTextarea(event.target.value)
  }

  return {
    nameInput,
    emailInput,
    messageTextarea,
    handleSubmit,
    handleNameChange,
    handleEmailChange,
    handleMessageChange
  }
}