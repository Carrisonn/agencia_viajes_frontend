import { TravelImage } from './TravelImage.jsx'
import { TravelDate } from './TravelDate.jsx'
import { TravelAvailable } from './TravelAvailable.jsx'
import { Link } from './Link.jsx'
import styles from './TravelCard.module.css'

export function TravelCard({ travel }) {
  const {
    image,
    travel_name,
    departure_date,
    return_date,
    available,
    description,
    slug
  } = travel

  return (
    <div className={`card ${styles.travel_card}`}>
      <TravelImage image={image} />

      <h2>{travel_name}</h2>

      <TravelDate departure_date={departure_date} return_date={return_date} />
      <TravelAvailable available={available} />

      <p>
        {description.substring(0, 120) + '...'}
      </p>

      <Link href={`/travels/${slug}`} className='btn'>
        Saber más
      </Link>
    </div>
  )
}