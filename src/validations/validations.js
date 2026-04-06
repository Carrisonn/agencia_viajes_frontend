export function validateData(...data) {
  const [name, email, message] = data

  if (!isValidName(name)) return { isValidData: false, validationError: 'El nombre introducido es inválido' }
  if (!isValidEmail(email)) return { isValidData: false, validationError: 'El email introducido es inválido' }
  if (!isValidMessage(message)) return { isValidData: false, validationError: 'El mensaje no puede contener más de 60 caracteres' }

  return { isValidData: true }
}

function isValidName(name) {
  return typeof name === 'string' && name.trim() !== ''
}

function isValidEmail(email) {
  const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/

  return typeof email === 'string' && regex.test(email)
}

function isValidMessage(message) {
  return typeof message === 'string' && message.length <= 60
}