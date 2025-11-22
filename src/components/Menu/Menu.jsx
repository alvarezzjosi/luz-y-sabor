import styles from './Menu.module.css'
import useInView from '../../hooks/useInView'
import boxClasica from '../../assets/menu/box-clasica.webp'
import boxPremium from '../../assets/menu/box-premium.webp'
import boxRomantica from '../../assets/menu/box-romantica.webp'
import boxFit from '../../assets/menu/box-fit.webp'
import boxDulce from '../../assets/menu/box-dulce.webp'
import boxSalada from '../../assets/menu/box-salada.webp'

const items = [
    {
        id: 'clasica',
        name: 'Box Desayuno Clásica',
        desc: 'Café o jugo, panes artesanales, mermelada y fruta de estación.',
        price: 'Gs. 85.000',
        img: boxClasica,
        badge: 'Más pedido',
    },
    {
        id: 'premium',
        name: 'Box Brunch Premium',
        desc: 'Selección dulce/salada, mini sándwiches, pastries y bebida.',
        price: 'Gs. 150.000',
        img: boxPremium,
        badge: 'Para compartir',
    },
    {
        id: 'romantica',
        name: 'Box Romántica',
        desc: 'Croissants, corazoncitos de brownie y flores secas decorativas.',
        price: 'Gs. 120.000',
        img: boxRomantica,
    },
    {
        id: 'fit',
        name: 'Box Fit',
        desc: 'Granola, yogur, fruta fresca y pan de masa madre.',
        price: 'Gs. 95.000',
        img: boxFit,
    },
    {
        id: 'dulce',
        name: 'Box Dulce',
        desc: 'Tortitas caseras, cookies y mermeladas artesanales.',
        price: 'Gs. 100.000',
        img: boxDulce,
    },
    {
        id: 'salada',
        name: 'Box Salada',
        desc: 'Scones de queso, mini quiche y dips.',
        price: 'Gs. 110.000',
        img: boxSalada,
    },
]

// Tarjeta individual observada
function MenuCard({ item, index }) {
  const { ref, visible } = useInView() // cada card observa su propio viewport

  return (
    <article
      ref={ref}
      className={`${styles.card} ${visible ? styles.cardVisible : ''}`}
      role="listitem"
      style={{ '--i': index }}
    >
      <div className={styles.media}>
        <img
          src={item.img}
          width="600"
          height="600"
          loading="lazy"
          decoding="async"
          alt={item.name}
        />
        {item.badge && <span className={styles.badge}>{item.badge}</span>}
      </div>

      <div className={styles.body}>
        <h3 className={styles.name}>{item.name}</h3>
        <p className={styles.desc}>{item.desc}</p>
      </div>

      <div className={styles.footer}>
        <span className={styles.price}>{item.price}</span>
        <a
          className={styles.cta}
          href={`https://wa.me/595974893634?text=Hola!%20Quiero%20encargar%20${encodeURIComponent(item.name)}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Encargar ${item.name} por WhatsApp`}
        >
          Encargar
        </a>
      </div>
    </article>
  )
}

export default function Menu() {
  return (
    <section id="menu" className={styles.menu}>
      <div className={styles.wrap}>
        <header className={styles.head}>
          <p className={styles.kicker}>Nuestro Menú</p>
          <h2 className={styles.title}>Cajas listas para disfrutar</h2>
          <p className={styles.lead}>
            Elegí tu favorita. Podés personalizar sabores y bebida al confirmar el pedido.
          </p>
        </header>

        <div className={styles.grid} role="list">
          {items.map((item, i) => (
            <MenuCard key={item.id} item={item} index={i} />
          ))}
        </div>

        <p className={styles.note}>
          *Fotos de referencia. Las opciones pueden variar según temporada.
        </p>
      </div>
    </section>
  )
}