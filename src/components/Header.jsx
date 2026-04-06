import { Link } from './Link.jsx'
import styles from './Header.module.css'

export function Header({ isHome }) {
  const homeStyles = isHome ? 'home' : ''

  return (
    <header className={`${homeStyles}`}>
      <div className={`container ${styles.header_wrapper}`}>
        <div className={styles.logo_wrapper}>
          <Link href='/'>
            <img src='/images/logo.svg' alt="Logo de la empresa" title='Inicio de la página Agencia de Viajes' />
          </Link>
        </div>
        <nav>
          <Link href='/about-us' title='Nosotros'>Nosotros</Link>
          <Link href='/travels' title='Viajes'>Viajes</Link>
          <Link href='/testimonials' title='Testimoniales'>Testimoniales</Link>
        </nav>
      </div>
    </header >
  )
}