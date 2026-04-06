import { Header } from '../components/Header.jsx'
import { BenefitsCard } from '../components/BenefitsCard.jsx'
import { Footer } from '../components/Footer.jsx'
import styles from './AboutUs.module.css'

export function AboutUs() {
  return (
    <>
      <Header />

      <main className='container'>
        <section>
          <h1>Sobre Nosotros</h1>

          <div className='wrapper'>
            <div className='column'>
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Non at quisquam atque assumenda mollitia veniam est impedit debitis id cum, possimus aperiam! Iure expedita ducimus alias pariatur placeat est molestias!
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Non at quisquam atque assumenda mollitia veniam est impedit debitis id cum, possimus aperiam! Iure expedita ducimus alias pariatur placeat est molestias!Lorem ipsum dolor sit amet consectetur adipisicing elit.
              </p>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Non at quisquam atque assumenda mollitia veniam est impedit debitis id cum, possimus aperiam! Iure expedita ducimus alias pariatur placeat est molestias!
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Non at quisquam atque assumenda mollitia veniam est impedit debitis id cum, possimus aperiam! Iure expedita ducimus alias pariatur placeat est molestias.
              </p>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Non at quisquam atque assumenda mollitia veniam est impedit debitis id cum, possimus aperiam! Iure expedita ducimus alias pariatur placeat est molestias!
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
              </p>
            </div>
            <img src="/images/nosotros.jpg" alt="Imagen sobre Nosotros" />
          </div>
        </section>
      </main>

      <section>
        <div className={styles.background}>
          <div className='container grid'>
            <BenefitsCard benefit={'seguridad'} />
            <BenefitsCard benefit={'destinos'} />
            <BenefitsCard benefit={'precios'} />
          </div>
        </div >
      </section>

      <Footer />
    </>
  )
}