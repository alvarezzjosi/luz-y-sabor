import styles from './Footer.module.css'
import logo from '../../assets/lys_header.svg'
import nextlabLogo from '../../assets/nextlab-logo-footer.svg'

import useInView from '../../hooks/useInView'

export default function Footer() {
    const { ref, visible } = useInView({ threshold: 0.1, rootMargin: '0px 0px -10% 0px' })
    const year = new Date().getFullYear()

    const scrollToTop = () => {
    const topEl = document.getElementById('top-page')

    if (topEl && topEl.scrollIntoView) {
        // Usa el mismo mecanismo que los links de ancla
        topEl.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        })
    } else {
        // Fallback por si algo raro pasa
        window.scrollTo({
            top: 0,
            left: 0,
            behavior: 'smooth'
        })

        // Por si el scroll real está en html/body
        document.documentElement.scrollTop = 0
        document.body.scrollTop = 0
    }
}


    return (
        <footer className={styles.footer}>
            <div
                ref={ref}
                className={`${styles.inner} ${visible ? styles.innerVisible : ''}`}
            >
                {/* Columna marca */}
                <div className={styles.brandCol}>
                    <a href="/" className={styles.brand} aria-label="Ir al inicio">
                        <img src={logo} alt="Luz & Sabor" className={styles.logo} />
                    </a>
                    <p className={styles.tagline}>
                        Te acompañamos con desayunos y brunch hechos a mano, perfectos para cualquier ocasión.
                    </p>

                    <div className={styles.socials} aria-label="Redes sociales">
                        <a
                            href="https://instagram.com"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <svg
                                className={styles.socialIcon}
                                viewBox="0 0 24 24"
                                aria-hidden="true"
                            >
                                <path d="M12,2.162c3.204,0,3.584,0.012,4.849,0.07c1.308,0.06,2.655,0.358,3.608,1.311c0.962,0.962,1.251,2.296,1.311,3.608
           c0.058,1.265,0.07,1.645,0.07,4.849c0,3.204-0.012,3.584-0.07,4.849c-0.059,1.301-0.364,2.661-1.311,3.608
           c-0.962,0.962-2.295,1.251-3.608,1.311c-1.265,0.058-1.645,0.07-4.849,0.07s-3.584-0.012-4.849-0.07
           c-1.291-0.059-2.669-0.371-3.608-1.311c-0.957-0.957-1.251-2.304-1.311-3.608c-0.058-1.265-0.07-1.645-0.07-4.849
           c0-3.204,0.012-3.584,0.07-4.849c0.059-1.296,0.367-2.664,1.311-3.608c0.96-0.96,2.299-1.251,3.608-1.311
           C8.416,2.174,8.796,2.162,12,2.162 M12,0C8.741,0,8.332,0.014,7.052,0.072C5.197,0.157,3.355,0.673,2.014,2.014
           C0.668,3.36,0.157,5.198,0.072,7.052C0.014,8.332,0,8.741,0,12c0,3.259,0.014,3.668,0.072,4.948c0.085,1.853,0.603,3.7,1.942,5.038
           c1.345,1.345,3.186,1.857,5.038,1.942C8.332,23.986,8.741,24,12,24c3.259,0,3.668-0.014,4.948-0.072
           c1.854-0.085,3.698-0.602,5.038-1.942c1.347-1.347,1.857-3.184,1.942-5.038C23.986,15.668,24,15.259,24,12
           c0-3.259-0.014-3.668-0.072-4.948c-0.085-1.855-0.602-3.698-1.942-5.038c-1.343-1.343-3.189-1.858-5.038-1.942
           C15.668,0.014,15.259,0,12,0z" />
                                <path d="M12,5.838c-3.403,0-6.162,2.759-6.162,6.162c0,3.403,2.759,6.162,6.162,6.162s6.162-2.759,6.162-6.162
           C18.162,8.597,15.403,5.838,12,5.838z M12,16c-2.209,0-4-1.791-4-4s1.791-4,4-4s4,1.791,4,4S14.209,16,12,16z" />
                                <circle cx="18.406" cy="5.594" r="1.44" />
                            </svg>


                        </a>
                        <a
                            href="https://facebook.com"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <svg
                                className={styles.socialIcon}
                                viewBox="0 0 24 24"
                                aria-hidden="true"
                            >
                                <path
                                    d="M24,12.073c0,5.989-4.394,10.954-10.13,11.855v-8.363h2.789l0.531-3.46H13.87V9.86c0-0.947,0.464-1.869,1.95-1.869h1.509
       V5.045c0,0-1.37-0.234-2.679-0.234c-2.734,0-4.52,1.657-4.52,4.656v2.637H7.091v3.46h3.039v8.363C4.395,23.025,0,18.061,0,12.073
       c0-6.627,5.373-12,12-12S24,5.445,24,12.073z"
                                />
                            </svg>

                        </a>
                        <a
                            href="https://whatsapp.com"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <svg
                                className={styles.socialIcon}
                                viewBox="0 0 24 24"
                                aria-hidden="true"
                            >
                                <path
                                    fillRule="evenodd"
                                    clipRule="evenodd"
                                    d="M20.463 3.488C18.217 1.24 15.231.001 12.05 0 5.495 0 .16 5.334.157 11.892c0 2.096.547 4.142 1.588 5.946L.057 24l6.304-1.654a11.85 11.85 0 0 0 5.688 1.448h.005c6.554 0 11.89-5.335 11.893-11.893-.003-3.178-1.24-6.167-3.484-8.413ZM12.046 21.785h-.004c-1.774 0-3.513-.477-5.031-1.378l-.361-.214-3.741.981.999-3.648-.235-.374c-.99-1.574-1.512-3.393-1.511-5.26.002-5.45 4.437-9.884 9.889-9.884 2.64 0 5.122 1.03 6.988 2.898 1.866 1.869 2.893 4.352 2.892 6.993-.001 5.447-4.435 9.881-9.883 9.881Zm5.426-7.403c-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.148s-.767.967-.941 1.166c-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059s-.018-.458.13-.606c.134-.133.297-.347.446-.521.168-.184.217-.308.317-.507.099-.198.05-.372-.025-.521-.075-.149-.669-1.612-.916-2.207-.241-.58-.486-.501-.669-.51a5.36 5.36 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.298-1.04 1.017-1.04 2.479 0 1.463 1.065 2.876 1.213 3.074.148.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.29.173-1.413-.074-.123-.272-.197-.569-.346Z"
                                />
                            </svg>

                        </a>
                    </div>
                </div>

                {/* Columna enlaces */}
                <div className={styles.linksCol}>
                    <h3 className={styles.colTitle}>Secciones</h3>
                    <ul className={styles.list}>
                        <li><a href="#menu">Menú</a></li>
                        <li><a href="#sobre">Sobre Nosotros</a></li>
                        <li><a href="#opiniones">Opiniones</a></li>
                        <li><a href="#contacto">Contacto</a></li>
                    </ul>
                </div>

                {/* Columna contacto */}
                <div className={styles.contactCol}>
                    <h3 className={styles.colTitle}>Contacto</h3>
                    <dl className={styles.info}>
                        <div>
                            <dt>WhatsApp</dt>
                            <dd>
                                <a
                                    href="https://wa.me/595XXXXXXXXX"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    +595 9XX XXX XXX
                                </a>
                            </dd>
                        </div>

                        <div>
                            <dt>Correo</dt>
                            <dd>
                                <a href="mailto:hola@luzysabor.demo">
                                    hola@luzysabor.demo
                                </a>
                            </dd>
                        </div>

                        <div>
                            <dt>Horarios</dt>
                            <dd>Lunes a sábado: 08:00–18:00</dd>
                        </div>

                        <div>
                            <dt>Envíos</dt>
                            <dd>Asunción y alrededores</dd>
                        </div>
                    </dl>
                </div>
            </div>

            {/* Franja legal */}
            <div className={styles.bottom}>
                <div className={styles.bottomInner}>
                    <span>© {year} Luz &amp; Sabor</span>
                    <a
                            href="https://instagram.com/nextlab.py"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.madeByLink}
                            aria-label="Visitar NextLab en Instagram"
                        >
                    <div className={styles.madeBy}>
                        <span className={styles.madeByLabel}>Demo por</span>
                            <img
                                src={nextlabLogo}
                                alt="NextLab"
                                className={styles.madeByLogo}
                            />
                        
                    </div>
                    </a>
                    <button
                        type="button"
                        className={styles.toTop}
                        onClick={scrollToTop}
                        aria-label="Volver arriba"
                    >
                        ↑
                    </button>
                </div>
            </div>
        </footer>
    )
}
