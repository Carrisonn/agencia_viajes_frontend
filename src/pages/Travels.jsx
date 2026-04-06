import { useEffect } from 'react'
import { useTravelAPI } from '../hooks/useTravelAPI.jsx'
import { Header } from '../components/Header.jsx'
import { SectionNextTravels } from '../components/SectionNextTravels.jsx'
import { Footer } from '../components/Footer.jsx'

export function Travels() {
  const { getTravels } = useTravelAPI()

  useEffect(() => {
    getTravels({ limit: 9 })
  }, [])

  return (
    <>
      <Header />
      <main className="container">
        <SectionNextTravels />
      </main>
      <Footer />
    </>
  )
}