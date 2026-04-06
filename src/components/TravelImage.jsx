export function TravelImage({ image }) {
  return (
    <img
      loading='lazy'
      src={`/images/destinos_${image}.jpg`}
      alt={`Imagen sobre ${image}`}
      title={`Imagen sobre ${image}`}
    />
  )
}