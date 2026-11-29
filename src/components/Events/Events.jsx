import { events } from '../../data/academyData';
import Button from '../ui/Button';
import styles from './Events.module.css';

export default function Events() {
  return (
    <section id="eventos" className={`${styles.events} reveal-on-scroll`} aria-labelledby="events-title">
      <div className={styles.header}>
        <span className={styles.tag}>COMUNIDADE & NOVIDADES</span>
        <h2 id="events-title" className={styles.heading}>
          Eventos & <span className="accent">Destaques</span>
        </h2>
        <p className={styles.subheading}>
          Mais que uma academia, somos uma comunidade. Fique por dentro das nossas provas, desafios e eventos especiais.
        </p>
      </div>

      <div className={styles.grid}>
        {events.map((event, index) => (
          <article
            key={event.id}
            className={`${styles.card} reveal-on-scroll`}
            style={{ '--stagger': index }}
          >
            <div className={styles.media}>
              <img
                src={event.image}
                alt={event.imageAlt}
                className={styles.image}
                loading="lazy"
                decoding="async"
              />
              <div className={styles.overlay} />
              {event.badge && <span className={styles.badge}>{event.badge}</span>}
              <span className={styles.dateBadge}>{event.date}</span>
            </div>

            <div className={styles.content}>
              <span className={styles.category}>{event.tag}</span>
              <h3 className={styles.title}>{event.title}</h3>
              <p className={styles.description}>{event.description}</p>

              <div className={styles.action}>
                <Button
                  href={event.cta.href}
                  variant="outline"
                  className={styles.btn}
                >
                  {event.cta.label}
                </Button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
