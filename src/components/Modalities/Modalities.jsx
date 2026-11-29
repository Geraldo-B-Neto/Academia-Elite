import { Link } from 'react-router-dom';
import { modalities } from '../../data/academyData';
import Button from '../ui/Button';
import styles from './Modalities.module.css';

export default function Modalities() {
  return (
    <section id="modalidades" className={styles.modalities} aria-labelledby="modalities-title">
      <div className={styles.header}>
        <span className={styles.tag}>MODALIDADES</span>
        <h2 id="modalities-title" className={styles.heading}>
          Treinos que geram <span className="accent">resultado</span>
        </h2>
        <p className={styles.subheading}>
          Escolha a modalidade que melhor combina com seu objetivo e comece hoje mesmo.
        </p>
      </div>

      <ul className={styles.list}>
        {modalities.map((item, index) => (
          <li
            key={item.id}
            className={`${styles.item} reveal-on-scroll`}
            style={{ '--stagger': index }}
          >
            <article className={styles.card} aria-labelledby={`modality-${item.id}`}>
              <div className={styles.media}>
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  width="339"
                  height="202"
                  loading="lazy"
                  decoding="async"
                />
                <div className={styles.mediaOverlay} aria-hidden="true" />
                <h3 id={`modality-${item.id}`} className={styles.title}>
                  <Link to={`/modalidades/${item.slug}`} className={styles.cardLink}>
                    {item.title}
                  </Link>
                </h3>
              </div>
              <div className={styles.descriptionCard}>
                <p className={styles.description}>{item.description}</p>
              </div>
            </article>
            <Button
              href={item.cta.href}
              className={styles.cta}
              aria-label={`${item.cta.label} de ${item.title}`}
            >
              {item.cta.label}
            </Button>
            <Link
              to={`/modalidades/${item.slug}`}
              className={styles.details}
              aria-label={`Ver detalhes de ${item.title}`}
            >
              Ver detalhes e professores →
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
