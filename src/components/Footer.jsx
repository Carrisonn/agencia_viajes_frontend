import { Link } from './Link.jsx'
import styles from './Footer.module.css'

export function Footer() {
  const actualYear = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footer_wrapper}`}>
        <p>Todos los derechos reservados - {actualYear}</p>
        <nav>
          <Link href='/about-us' title='Nosotros'>Nosotros</Link >
          <Link href='/travels' title='Viajes'>Viajes</Link >
          <Link href='/testimonials' title='Testimoniales'>Testimoniales</Link >
        </nav>
      </div>
    </footer>
  )

}