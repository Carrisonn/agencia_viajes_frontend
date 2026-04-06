import { useTravelStore } from '../store/travelStore.js'
import { useRouter } from './useRouter.jsx'

export function useTravelAPI() {
  const setTravels = useTravelStore(state => state.setTravels)
  const setSelectedTravel = useTravelStore(state => state.setSelectedTravel)
  const setApiTravelsMessage = useTravelStore(state => state.setApiTravelsMessage)
  const setIsLoading = useTravelStore(state => state.setIsLoading)
  const { getTravelSlug } = useRouter()

  const getTravels = async ({ limit = 3 }) => {
    setIsLoading(true)

    const API_URL = `${import.meta.env.VITE_API_URL}/travels?limit=${limit}`

    try {
      const response = await fetch(API_URL)
      if (!response.ok) setApiTravelsMessage('Vaya... parece que hubo un problema al obtener los viajes, lo sentimos, inténtelo de nuevo más tarde')

      const { travels } = await response.json()

      setTravels(travels)
    } catch (error) {
      // console.log(error)
      setApiTravelsMessage('Vaya... parece que hubo un problema al obtener los viajes, lo sentimos, inténtelo de nuevo más tarde')
    } finally {
      setIsLoading(false)
    }
  }

  const getTravel = async () => {
    setIsLoading(true)

    const slug = getTravelSlug()
    const API_URL = `${import.meta.env.VITE_API_URL}/travels/${slug}`

    try {
      const response = await fetch(API_URL)
      if (!response.ok) return setApiTravelsMessage('Vaya. parece que hubo un problema al obtener el viaje, lo sentimos, inténtelo de nuevo mas tarde')

      const { travel } = await response.json()

      setSelectedTravel(travel)
    } catch (error) {
      // console.log(error)
      setApiTravelsMessage('Vaya... parece que hubo un problema al obtener el viaje, lo sentimos, inténtelo de nuevo mas tarde')
      setSelectedTravel(null)
    } finally {
      setIsLoading(false)
    }
  }

  return {
    getTravels,
    getTravel
  }
}