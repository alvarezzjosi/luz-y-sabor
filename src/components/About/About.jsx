import { useEffect, useRef, useState } from 'react'
import styles from './About.module.css'
import aboutImg from '../../assets/img/about-coffee.webp'

export default function About() {
  const sectionRef = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true)
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.25 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="sobre"
      ref={sectionRef}
      className={`${styles.about}`}
    >
      <div className={styles.wave} aria-hidden>
        <svg viewBox="0 0 1440 100" preserveAspectRatio="none">
          <path d="M0,60 C240,100 480,0 720,40 C960,80 1200,20 1440,60 L1440,100 L0,100 Z" />
        </svg>
      </div>

      <div className={`${styles.grid} ${visible ? styles.gridVisible : ''}`}>
        <div className={styles.card}>
          <p className={styles.kicker}>Nuestra cocina</p>
          <h2 className={styles.title}>
            Hecho a mano, <span>listo para compartir</span>
          </h2>
          <p className={styles.lead}>
            Usamos recetas propias, materias primas locales y un empaque que
            luce sin esfuerzo. Desayunos y brunch que llegan con buen aspecto y
            mejor sabor.
          </p>

          <ul className={styles.list} role="list">
            <li>
              <span className={styles.check} aria-hidden>
                <svg width="16" height="16" viewBox="0 0 24 24">
                  <path
                    d="M20 6L9 17l-5-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              Panificados y dulces propios
            </li>
            <li>
              <span className={styles.check} aria-hidden>
                <svg width="16" height="16" viewBox="0 0 24 24">
                  <path
                    d="M20 6L9 17l-5-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              Ingredientes de productores locales
            </li>
            <li>
              <span className={styles.check} aria-hidden>
                <svg width="16" height="16" viewBox="0 0 24 24">
                  <path
                    d="M20 6L9 17l-5-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              Presentación lista para regalar
            </li>
          </ul>
        </div>

        <div className={styles.media}>
          <img
            src={aboutImg}
            alt="Café y bollería artesanal servidos en mesa"
            decoding="async"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  )
}
