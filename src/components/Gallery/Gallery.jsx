import { gallery } from '../../data/academyData';
import styles from './Gallery.module.css';

export default function Gallery() {
  return (
    <section id="galeria" className={`${styles.gallery} reveal-on-scroll`} aria-labelledby="gallery-title">
      <div className={styles.header}>
        <span className={styles.tag}>ESTRUTURA</span>
        <h2 id="gallery-title" className={styles.heading}>
          Nosso <span className="accent">Espaço</span>
        </h2>
        <p className={styles.subheading}>
          Ambiente climatizado, aparelhos modernos e espaço amplo pensado para a sua evolução diária.
        </p>
      </div>

      <div className={styles.gridContainer}>
        <ul className={styles.grid}>
          {gallery.map((photo, index) => (
            <li
              key={photo.id}
              className={`${styles.item} reveal-on-scroll`}
              style={{ '--stagger': index % 3 }}
            >
              <div className={styles.imageCard}>
                <img
                  src={photo.image}
                  alt={photo.alt}
                  className={styles.image}
                  loading="lazy"
                  decoding="async"
                />
                <div className={styles.overlay}>
                  <p className={styles.caption}>{photo.alt}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
