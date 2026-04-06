import styles from '../pages/AboutUs.module.css'

export function BenefitsCard({ benefit }) {
  return (
    <div className='column'>
      <img
        src={`/images/icono_${benefit}.svg`}
        alt={`Icono de ${benefit}`}
        title={`Icono de ${benefit}`}
        className={styles.icon}
      />
      <h2 className='text-center'>{benefit}</h2>
      <p className='text-center'>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Non at quisquam atque assumenda mollitia veniam est impedit debitis id cum.
      </p>
    </div>
  )
}