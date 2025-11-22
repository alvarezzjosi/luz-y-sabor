import styles from './Testimonials.module.css'
import useInView from '../../hooks/useInView'

const reviews = [
    {
        id: 'rev1',
        name: 'María G.',
        tag: 'Cumpleaños',
        rating: 5,
        text: 'Llegó puntual y hermoso. A mi mamá le encantó la presentación y los sabores.',
        date: 'Nov 2025'
    },
    {
        id: 'rev2',
        name: 'Jorge P.',
        tag: 'Brunch entre amigos',
        rating: 5,
        text: 'Pedimos la Premium para 4 y rindió perfecto. Todo fresco y bien empaquetado!',
        date: 'Oct 2025'
    },
    {
        id: 'rev3',
        name: 'Lu Ferreira',
        tag: 'Regalo sorpresa',
        rating: 4,
        text: 'Muy delicado y rico. Agregaron una tarjetita con el mensaje, detalle que suma.',
        date: 'Sep 2025'
    },
    {
        id: 'rev4',
        name: 'Belén S.',
        tag: 'Aniversario',
        rating: 5,
        text: 'Nos encantó la box romántica, se notaba el cuidado en cada detalle! Repetiríamos sin dudar.',
        date: 'Ago 2025'
    },
    {
        id: 'rev5',
        name: 'Rodrigo L.',
        tag: 'Evento de empresa',
        rating: 5,
        text: 'Contratamos varias cajas para un desayuno corporativo. Todos quedaron fascinados con la presentación.',
        date: 'Jul 2025'
    },
    {
        id: 'rev6',
        name: 'Cami Duarte',
        tag: 'Regalo sorpresa',
        rating: 4,
        text: 'Excelente atención por WhatsApp y entrega rápida. Las porciones justas y muy sabrosas.',
        date: 'Jun 2025'
    },
]

function Stars({ n = 5 }) {
    return (
        <span className={styles.stars} aria-label={`${n} estrellas`}>
            {Array.from({ length: n }).map((_, i) => (
                <svg key={i} viewBox="0 0 24 24" className={styles.star} aria-hidden>
                    <path d="M12 2l3 6 6 .9-4.4 4.3 1 6-5.6-3-5.6 3 1-6L3 8.9 9 8l3-6z" />
                </svg>
            ))}
        </span>
    )
}

function TestimonialCard({ r, index }) {
    const { ref, visible } = useInView({ threshold: 0.12, rootMargin: "0px 0px -12% 0px" })
    return (
        <article
            ref={ref}
            className={`${styles.card} ${visible ? styles.cardVisible : ''}`}
            style={{ '--i': index }}
            role="listitem"
        >
            <header className={styles.header}>
                <div className={styles.avatar} aria-hidden>{r.name[0]}</div>
                <div className={styles.meta}>
                    <strong className={styles.name}>{r.name}</strong>
                    <span className={styles.tag}>{r.tag} · {r.date}</span>
                </div>
                <Stars n={r.rating} />
            </header>
            <p className={styles.text}>{r.text}</p>
        </article>
    )
}

export default function Testimonials() {
    return (
        <section id="opiniones" className={styles.section} aria-label="Opiniones de clientes">
            <div className={styles.wrap}>
                <header className={styles.head}>
                    <p className={styles.kicker}>Opiniones</p>
                    <h2 className={styles.title}>Lo que dicen de Luz &amp; Sabor</h2>
                    <p className={styles.lead}>Comentarios reales de pedidos recientes.</p>
                </header>

                <div className={styles.grid} role="list">
                    {reviews.map((r, i) => (
                        <TestimonialCard key={r.id} r={r} index={i} />
                    ))}
                </div>
            </div>
        </section>
    )
}
