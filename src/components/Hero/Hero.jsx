import styles from './Hero.module.css'
import whatsIcon from '../../assets/icons/WhatsApp-w.svg'
import heroImg from '../../assets/img/hero-banner.png'

export default function Hero() {
    return (
        <section className={styles.hero}>
            <div className={`${styles.grid}`}>
                <div className={styles.content}>
                    <h1 className={styles.title}>
                        Desayunos y brunch artesanales para tus <span>momentos especiales</span>
                    </h1>
                    <p className={styles.subtitle}>
                        Cajas listas para regalar o compartir: ingredientes locales, presentación cuidada y entrega rápida en Asunción.
                    </p>

                    <div className={styles.actions}>
                        <a
                            href="https://wa.me/595974893634?text=Hola!%20Quiero%20info%20sobre%20cajas%20de%20brunch"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.btn}
                            aria-label='Chatear por WhatsApp'
                        >
                            <img src={whatsIcon} alt="" />
                            Pedí por WhatsApp
                        </a>
                        <a href="#menu" className={styles.actionbtnghost}>Ver menú</a>
                    </div>

                    <p className={styles.meta}>
                        Envíos de lunes a sábado · Pedidos con 24 h de anticipación
                    </p>
                </div>
                <div className={styles.media}>
                    <img src={heroImg} alt="Desayuno" decoding='async' />
                </div>
            </div>
        </section>
    )
}
