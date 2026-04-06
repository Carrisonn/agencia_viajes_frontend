export function SectionAboutUs() {
  return (
    <section>
      <h1>Sobre Nosotros</h1>

      <div className='wrapper'>
        <div className='column'>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean nec porttitor quam. Cras viverra efficitur dui fringilla iaculis.Suspendisse potenti. In vel ante quam. Etiam accumsan interdum tincidunt. Nulla mattis mi nec risus pretium, in tempor arcu vestibulum. Donec ut tortor vel tortor mollis semper. Phasellus varius purus consequat, semper ex in, congue dui. Nunc condimentum dolor a eros tincidunt posuere.
          </p>
          <p>
            Donec ut tortor vel tortor mollis semper. Phasellus varius purus consequat, semper ex in, congue dui. Nunc condimentum dolor aeros tincidunt posuere. Donec ut tortor vel tortor mollis semper.
          </p>
        </div>

        <img
          loading='lazy'
          src="/images/inicio_nosotros.jpg"
          alt="Imagen sobre Agencia de Viajes"
          title='Imagen sobre Agencia de Viajes'
        />
      </div>
    </section >
  )
}