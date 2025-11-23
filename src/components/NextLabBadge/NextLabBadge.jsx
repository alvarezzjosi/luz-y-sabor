import { useState, useEffect, useRef } from 'react'
import styles from './NextLabBadge.module.css'
import nextlabBadge from './assets/nextlab-badge.svg'
import nextlabWordmark from './assets/nextlab-wordmark.svg'

export default function NextLabBadge({ pageType = 'landing page' }) {
  const labelContent = (
    <>
      Esta{' '}
      <strong className={styles.labelStrong}>{pageType}</strong>
      {' '}es una demo de NextLab
    </>
  )

  const [open, setOpen] = useState(false)
  const [labelOpen, setLabelOpen] = useState(false)
  const [hideBadge, setHideBadge] = useState(false)
  const [minimized, setMinimized] = useState(false)

  // 👇 nuevos estados
  const [isHiding, setIsHiding] = useState(false)
  const [isShowing, setIsShowing] = useState(false)

  const buttonRef = useRef(null)
  const panelRef = useRef(null)

  const slides = [
    {
      id: 'demo',
      title: 'Sobre esta demo',
      body:
        'Esta página existe solo con fines demostrativos. Luz & Sabor, productos, precios y textos son ficticios y fueron creados para mostrar cómo podría verse tu marca con NextLab.'
    },
    {
      id: 'pagina',
      title: 'Sobre esta landing',
      body:
        'La estructura, secciones y animaciones están pensadas para cafeterías y pequeños emprendimientos: héroe principal, menú destacado, historia, galería y sección de contacto adaptada a mobile.'
    },
    {
      id: 'nextlab',
      title: 'Sobre NextLab',
      body:
        'En NextLab diseñamos landings rápidas, prolijas y enfocadas en conversión, pensadas para emprendedores que quieren verse profesionales online sin complicarse con lo técnico.'
    }
  ]

  const [activeSlide, setActiveSlide] = useState(0)

  // Animación de apertura del label al montar
  useEffect(() => {
    const showTimer = setTimeout(() => {
      setLabelOpen(true)
    }, 100)

    return () => clearTimeout(showTimer)
  }, [])

  // Auto-hide del label a los 5s cada vez que el panel está cerrado
  useEffect(() => {
    if (!labelOpen) return
    if (open) return

    const hideTimer = setTimeout(() => {
      setLabelOpen(false)
    }, 5000)

    return () => clearTimeout(hideTimer)
  }, [labelOpen, open])

  // Ocultar totalmente el badge cuando aparece el footer
  useEffect(() => {
    const footer = document.querySelector('footer')
    if (!footer) return

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        setHideBadge(entry.isIntersecting)
      },
      { threshold: 0.1 }
    )

    observer.observe(footer)
    return () => observer.disconnect()
  }, [])

  // Cerrar panel con ESC y click afuera
  useEffect(() => {
    if (!open) return

    const handleKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }

    const handleClickOutside = (e) => {
      if (
        panelRef.current &&
        !panelRef.current.contains(e.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(e.target)
      ) {
        setOpen(false)
      }
    }

    document.addEventListener('keydown', handleKey)
    document.addEventListener('mousedown', handleClickOutside)

    return () => {
      document.removeEventListener('keydown', handleKey)
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [open])

  // Carrusel: cambiar slide cada X segundos mientras el panel esté abierto
  useEffect(() => {
    if (!open) return

    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length)
    }, 6500)

    return () => clearInterval(interval)
  }, [open, slides.length, activeSlide])

  const handleBadgeClick = () => {
    if (!labelOpen && !open) {
      setLabelOpen(true)
      setOpen(true)
      return
    }
    setOpen((v) => !v)
  }

  const handleHideBadge = () => {
    // 🔸 dispara animación de salida
    setIsHiding(true)
    setOpen(false)
    setLabelOpen(false)

    // cuando termina la animación, realmente lo minimizamos
    setTimeout(() => {
      setMinimized(true)
      setIsHiding(false)
    }, 220) // mismo tiempo que en el CSS
  }

  // Si está minimizada, mostramos solo el botoncito lateral
  if (minimized) {
    if (hideBadge) return null

    return (
      <button
        type="button"
        className={styles.restoreBadge}
        onClick={() => {
          // badge vuelve, con una pequeña animación de entrada
          setMinimized(false)
          setIsShowing(true)
          setTimeout(() => setIsShowing(false), 220)
        }}
        aria-label="Volver a mostrar el panel de NextLab"
      >
        <span className={styles.restoreBadgeInner} />
      </button>
    )
  }

  return (
    <div
      className={`${styles.wrapper} ${
        hideBadge ? styles.hiddenWrapper : ''
      } ${isHiding ? styles.wrapperMinimizing : ''} ${
        isShowing ? styles.wrapperAppearing : ''
      }`}
    >
      {/* BOTÓN FLOTANTE */}
      <button
        ref={buttonRef}
        type="button"
        className={`${styles.badgeButton} ${open ? styles.badgeButtonOpen : ''}`}
        onClick={handleBadgeClick}
        aria-expanded={open}
        aria-controls="nextlab-panel"
        aria-label={
          open
            ? 'Cerrar panel informativo de NextLab'
            : 'Abrir información sobre NextLab'
        }
      >
        <span
          className={`${styles.label} ${
            labelOpen ? styles.labelVisible : styles.labelHidden
          }`}
          onTransitionEnd={(e) => {
            if (!labelOpen && e.propertyName === 'transform') {
              e.target.style.width = '0px'
              e.target.style.padding = '0px'
              e.target.style.margin = '0px'
            }
            if (labelOpen) {
              e.target.style.width = ''
              e.target.style.padding = ''
              e.target.style.margin = ''
            }
          }}
        >
          {labelContent}
        </span>

        <span className={styles.logoCircle}>
          <img src={nextlabBadge} alt="NextLab" className={styles.nextlabBadge} />
        </span>
      </button>

      {/* PANEL */}
      <div
        ref={panelRef}
        id="nextlab-panel"
        className={`${styles.panel} ${
          open ? styles.panelOpen : styles.panelClosed
        }`}
        role="dialog"
        aria-modal="false"
      >
        <div className={styles.panelHeader}>
          <img
            src={nextlabWordmark}
            alt="NextLab"
            className={styles.panelLogo}
          />

          <button
            type="button"
            className={styles.close}
            onClick={() => setOpen(false)}
            aria-label="Cerrar panel"
          >
            ×
          </button>
        </div>

        <div className={styles.slidesWrapper}>
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className={`${styles.slide} ${
                index === activeSlide ? styles.slideActive : styles.slideInactive
              }`}
            >
              <h3 className={styles.slideTitle}>{slide.title}</h3>
              <p className={styles.slideBody}>{slide.body}</p>
            </div>
          ))}

          <div className={styles.slideDots} aria-hidden="false">
            {slides.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                className={`${styles.slideDot} ${
                  index === activeSlide ? styles.slideDotActive : ''
                }`}
                onClick={() => setActiveSlide(index)}
                aria-label={`Ver: ${slide.title}`}
              />
            ))}
          </div>
        </div>

        <div className={styles.panelActions}>
          <a
            href="https://wa.me/595974893634?text=Hola!%20Vengo%20desde%20la%20demo%20de%20Luz%20y%20Sabor%20y%20quiero%20info%20sobre%20páginas%20web"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.primary}
          >
            Escribir por WhatsApp
          </a>
          <a
            href="https://instagram.com/nextlab.py"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.secondary}
          >
            Ver Instagram
          </a>
        </div>

        <button
          type="button"
          className={styles.hideBadgeButton}
          onClick={handleHideBadge}
        >
          Ocultar
        </button>
      </div>
    </div>
  )
}
