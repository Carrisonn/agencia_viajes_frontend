import { Route } from './components/Route.jsx'
import { Home } from './pages/Home.jsx'
import { AboutUs } from './pages/AboutUs.jsx'
import { Travels } from './pages/Travels.jsx'
import { TravelDetail } from './pages/TravelDetail.jsx'
import { Testimonials } from './pages/Testimonials.jsx'

function App() {
  return (
    <>
      <Route path='/' component={Home} />
      <Route path='/about-us' component={AboutUs} />
      <Route path='/travels' component={Travels} />
      <Route path='/travels/:slug' component={TravelDetail} />
      <Route path='/testimonials' component={Testimonials} />
    </>
  )
}

export default App
