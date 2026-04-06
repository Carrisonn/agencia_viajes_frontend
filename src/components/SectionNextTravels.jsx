import { useTravelStore } from '../store/travelStore.js'
import { TravelCard } from './TravelCard.jsx'

export function SectionNextTravels() {
  const travels = useTravelStore(state => state.travels)
  const isLoading = useTravelStore(state => state.isLoading)

  return (
    <section>
      <h1>Próximos viajes</h1>

      <div className='grid'>
        {
          isLoading || travels.length === 0
            ? <p>cargando...</p> // todo: mejorar el loader
            : travels.map(travel => <TravelCard travel={travel} key={travel.slug} />)
        }
      </div>
    </section>
  )
}