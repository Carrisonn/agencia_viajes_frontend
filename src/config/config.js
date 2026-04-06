export function config(data) {
  const API_URL = `${import.meta.env.VITE_API_URL}/testimonials`

  const CONFIG = {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  }

  return {
    API_URL,
    CONFIG
  }
}