import styles from './PromoBanner.module.css'
import spark from '../../assets/icons/spark.svg' // opcional, un ícono simple

export default function PromoBanner() {
    return (
        <section className={styles.banner} aria-label="Promoción de temporada">
            <div className={styles.wrap}>
                <div className={styles.text}>
                    <div className={styles.textkicker}>
                        {spark ? <img src={spark} alt="" className={styles.icon} /> : null}
                        <p className={styles.kicker}>Temporada</p>
                    </div>
                    <h3 className={styles.title}>Cajas navideñas disponibles hasta el 24 de diciembre</h3>
                    <p className={styles.note}>Reserva con 24 h de anticipación. Stock limitado.</p>
                </div>

                <a
                    className={styles.cta}
                    href="https://wa.me/595974893634?text=Hola!%20Quiero%20reservar%20una%20caja%20navide%C3%B1a"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Reservar por WhatsApp
                </a>
            </div>
        </section>
    )
}
