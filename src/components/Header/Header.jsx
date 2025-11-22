import { useState, useEffect } from 'react'
import styles from './Header.module.css'
import logo from '../../assets/lys_header.svg'
import whatsIcon from '../../assets/icons/WhatsApp-w.svg'

export default function Header() {
    const [open, setOpen] = useState(false)

    // Cerrar el menú al cambiar de tamaño a desktop
    useEffect(() => {
        const onResize = () => {
            if (window.innerWidth > 840 && open) setOpen(false)
        }
        window.addEventListener('resize', onResize)
        return () => window.removeEventListener('resize', onResize)
    }, [open])

    // Cerrar al navegar por anclas
    const handleNavClick = () => setOpen(false)

    useEffect(() => {
        const handleScroll = () => {
            const header = document.querySelector(`.${styles.header}`)
            if (window.scrollY > 40) header.classList.add(styles.scrolled)
            else header.classList.remove(styles.scrolled)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])


    return (
        <header className={styles.header}>
            <div className={styles.wrap}>
                <a href="/" className={styles.brand} aria-label="Ir al inicio">
                    <img src={logo} alt="Luz & Sabor" className={styles.logo} />
                </a>

                {/* Desktop: nav + cta / Mobile: botón hamburguesa */}
                <div className={styles.rightSide}>
                    <nav className={styles.nav} aria-label="Principal">
                        <a href="#menu" className={styles.link}>Menú</a>
                        <a href="#sobre" className={styles.link}>Sobre Nosotros</a>
                        <a href="#contacto" className={styles.link}>Contacto</a>
                    </nav>

                    <a
                        className={styles.cta}
                        href="https://wa.me/595974893634"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Abrir WhatsApp: Pedir ahora"
                    >
                        <img src={whatsIcon} alt="" />
                        Pedir ahora
                    </a>

                    <button
                        className={styles.menuButton}
                        aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
                        aria-expanded={open}
                        aria-controls="mobile-panel"
                        onClick={() => setOpen(v => !v)}
                    >
                        {/* Ícono hamburguesa/cerrar con SVG simple */}
                        <span className={styles.menuIcon} aria-hidden>
                            {!open ? (
                                <svg width="24" height="24" viewBox="0 0 24 24">
                                    <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                </svg>
                            ) : (
                                <svg width="24" height="24" viewBox="0 0 24 24">
                                    <path d="M6 6l12 12M18 6l-12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                </svg>
                            )}
                        </span>
                    </button>
                </div>
            </div>

            {/* Panel móvil */}
            <div
                id="mobile-panel"
                className={`${styles.mobilePanel} ${open ? styles.open : ''}`}
            >
                <nav className={styles.mobileNav} aria-label="Navegación móvil">
                    <a href="#menu" onClick={handleNavClick}>Menú</a>
                    <a href="#sobre" onClick={handleNavClick}>Sobre Nosotros</a>
                    <a href="#contacto" onClick={handleNavClick}>Contacto</a>
                </nav>

                <a
                    className={styles.mobileCta}
                    href="https://wa.me/595991000000"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleNavClick}
                >
                    <img src={whatsIcon} alt="" />
                    Pedir ahora
                </a>
            </div>
        </header>
    )
}
