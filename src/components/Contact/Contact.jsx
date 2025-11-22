import styles from './Contact.module.css'
import useInView from '../../hooks/useInView'

function InfoItem({ icon, title, children, index }) {
  const { ref, visible } = useInView({ threshold: 0.12, rootMargin: "0px 0px -12% 0px" })
  return (
    <div
      ref={ref}
      className={`${styles.infoItem} ${visible ? styles.itemVisible : ''}`}
      style={{ '--i': index }}
    >
      <span className={styles.icon} aria-hidden dangerouslySetInnerHTML={{ __html: icon }} />
      <div className={styles.itemText}>
        <h3 className={styles.infoTitle}>{title}</h3>
        <div className={styles.infoText}>{children}</div>
      </div>
    </div>
  )
}

export default function Contact() {
  const { ref: formRef, visible: formVisible } = useInView({ threshold: 0.1, rootMargin: "0px 0px -15% 0px" })
  const { ref: mapRef, visible: mapVisible }   = useInView({ threshold: 0.1, rootMargin: "0px 0px -15% 0px" })

  function handleSubmit(e) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const nombre   = fd.get('nombre')?.toString().trim() || ''
    const telefono = fd.get('telefono')?.toString().trim() || ''
    const fecha    = fd.get('fecha')?.toString().trim() || ''
    const mensaje  = fd.get('mensaje')?.toString().trim() || ''

    const texto = `Hola! Soy ${nombre}. Quisiera info para un pedido.
• Tel: ${telefono || '—'}
• Fecha tentativa: ${fecha || '—'}
• Mensaje: ${mensaje || '—'}`

    const url = `https://wa.me/595974893634?text=${encodeURIComponent(texto)}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  // Íconos SVG inline (color se controla desde CSS)
  const icPhone = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
</svg>
`
  const icClock = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
</svg>
`
  const icMap   = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
  <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
</svg>
`
  const icMail  = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
</svg>
`

  return (
    <section id="contacto" className={styles.section} aria-label="Contacto y ubicación">
      <div className={styles.wrap}>

        <header className={styles.head}>
          <p className={styles.kicker}>Contacto</p>
          <h2 className={styles.title}>Escribinos y coordinamos tu pedido</h2>
          <p className={styles.lead}>Respondemos rápido por WhatsApp. Pedidos con 24 h de anticipación.</p>
        </header>

        {/* Datos rápidos */}
        <div className={styles.infoGrid} role="list">
          <InfoItem icon={icPhone} title="WhatsApp" index={0}>
            <a className={styles.link} href="https://wa.me/595974893634" target="_blank" rel="noopener noreferrer">
              +595 9XX XXX XXX
            </a>
          </InfoItem>

          <InfoItem icon={icClock} title="Horarios" index={1}>
            Lunes a Sábado, de 8:00 a 18:00hs
          </InfoItem>

          <InfoItem icon={icMap} title="Cobertura de envíos" index={2}>
            Asunción y alrededores (consultá barrios disponibles).
          </InfoItem>

          <InfoItem icon={icMail} title="Correo" index={3}>
            <a className={styles.link} href="mailto:hola@luzysabor.demo">hola@luzysabor.demo</a>
          </InfoItem>
        </div>

        {/* Form + Mapa */}
        <div className={styles.grid}>
          <form
            ref={formRef}
            className={`${styles.form} ${formVisible ? styles.blockVisible : ''}`}
            onSubmit={handleSubmit}
          >
            <div className={styles.row}>
              <label className={styles.label}>
                Nombre y apellido
                <input className={styles.input} type="text" name="nombre" placeholder="Ej: Ana Gómez" required />
              </label>
              <label className={styles.label}>
                Teléfono
                <input className={styles.input} type="tel" name="telefono" placeholder="+595 9XX XXX XXX" />
              </label>
            </div>

            <div className={styles.row}>
              <label className={styles.label}>
                Fecha tentativa
                <input className={styles.input} type="date" name="fecha" />
              </label>
              <label className={styles.label}>
                Tipo de box (opcional)
                <select className={styles.input} name="tipo">
                  <option value="">Elegí una opción...</option>
                  <option>Desayuno Clásica</option>
                  <option>Brunch Premium</option>
                  <option>Romántica</option>
                  <option>Fit</option>
                  <option>Dulce</option>
                  <option>Salada</option>
                </select>
              </label>
            </div>

            <label className={styles.label}>
              Mensaje
              <textarea className={styles.textarea} name="mensaje" placeholder="Contanos qué tenés en mente" rows={5} />
            </label>

            <div className={styles.actions}>
              <button type="submit" className={styles.cta}>Enviar por WhatsApp</button>
              <span className={styles.helper}>No se envía email. Abrimos WhatsApp con tu mensaje.</span>
            </div>
          </form>

          <div
            ref={mapRef}
            className={`${styles.mapBox} ${mapVisible ? styles.blockVisible : ''}`}
            aria-label="Mapa de ubicación"
          >
            <div className={styles.mapTitle}>Estamos en Asunción</div>
            <iframe
              title="Mapa de Asunción"
              src="https://www.google.com/maps?q=Asunción,Paraguay&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  )
}
