import { useEffect } from 'react'
import { useTravelAPI } from '../hooks/useTravelAPI.jsx'
import { useRouter } from '../hooks/useRouter.jsx'
import { useTravelStore } from '../store/travelStore.js'
import { Header } from '../components/Header.jsx'
import { TravelImage } from '../components/TravelImage.jsx'
import { TravelDate } from '../components/TravelDate.jsx'
import { TravelAvailable } from '../components/TravelAvailable.jsx'
import { Footer } from '../components/Footer.jsx'

export function TravelDetail() {
  const { getTravel } = useTravelAPI()
  const { getTravelSlug } = useRouter()
  const slug = getTravelSlug()
  const isLoading = useTravelStore(state => state.isLoading)
  const selectedTravel = useTravelStore(state => state.selectedTravel)

  useEffect(() => {
    getTravel()
  }, [slug])

  if (isLoading || !selectedTravel) return <h1>Cargando...</h1> // todo: mejorar esto

  const {
    travel_name,
    image,
    departure_date,
    return_date,
    available,
    description,
    price
  } = selectedTravel

  return (
    <>
      <Header />

      <main className="container">
        <section>
          <h1>{travel_name}</h1>

          <div className="wrapper">
            <TravelImage image={image} />

            <div className='column'>
              <TravelDate departure_date={departure_date} return_date={return_date} />
              <TravelAvailable available={available} />
              <p>
                <svg viewBox="0 0 24 24" width={24} height={24} role="img" xmlns="http://www.w3.org/2000/svg" aria-labelledby="dolarIconTitle" stroke="#15b9d5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" color="#15b9d5">
                  <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
                  <g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g>
                  <g id="SVGRepo_iconCarrier">
                    <title id="dolarIconTitle">Dolar</title>
                    <path d="M12 4L12 6M12 18L12 20M15.5 8C15.1666667 6.66666667 14 6 12 6 9 6 8.5 7.95652174 8.5 9 8.5 13.140327 15.5 10.9649412 15.5 15 15.5 16.0434783 15 18 12 18 10 18 8.83333333 17.3333333 8.5 16"></path>
                  </g>
                </svg>
                {price}
              </p>

              <p>{description}</p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}