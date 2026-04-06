import styles from './SectionDiscount.module.css'

export function SectionDiscount() {
  return (
    <section>
      <div className={styles.discount_wrapper}>
        <div className={styles.discount_info}>
          <h3>5% de descuento</h3>
          <p>Viaje a Canadá</p>
          <p>20 de Marzo de 2026 - 28 de Marzo de 2026</p>
          <p>$1900 USD</p>
        </div>
      </div>
    </section>
  )
}