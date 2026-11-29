import { useState } from 'react';
import { testimonials } from '../../data/academyData';
import styles from './Testimonials.module.css';

function Quote({ text, highlight }) {
  if (!highlight || !text.includes(highlight)) return text;
  const [before, after] = text.split(highlight);
  return (
    <>
      {before}
      <span className="accent">{highlight}</span>
      {after}
    </>
  );
}

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const total = testimonials.length;
  const current = testimonials[index];
  const canNavigate = total > 1;

  const go = (step) => setIndex((i) => (i + step + total) % total);

  return (
    <section
      id="depoimentos"
      className={`${styles.testimonials} reveal-on-scroll`}
      aria-roledescription="carrossel"
      aria-labelledby="testimonials-title"
    >
      <div className={styles.header}>
        <span className={styles.tag}>DEPOIMENTOS</span>
        <h2 id="testimonials-title" className={styles.heading}>
          Evolução <span className="accent">Comprovada</span>
        </h2>
      </div>

      <div className={styles.cardContainer}>
        <figure
          key={current.id}
          className={styles.slide}
          aria-live="polite"
          aria-roledescription="slide"
          aria-label={`${index + 1} de ${total}`}
        >
          <div className={styles.photoWrapper}>
            <img
              className={styles.photo}
              src={current.image}
              alt={current.imageAlt}
              width="168"
              height="212"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className={styles.content}>
            <blockquote className={styles.quote}>
              <p>
                “<Quote text={current.quote} highlight={current.highlight} />”
              </p>
            </blockquote>

            <div className={styles.footer}>
              <figcaption className={styles.author}>{current.name}</figcaption>
              {current.role && <span className={styles.role}>{current.role}</span>}
            </div>
          </div>
        </figure>

        <div className={styles.controls}>
          <div className={styles.dots} aria-hidden="true">
            {testimonials.map((_, i) => (
              <span
                key={i}
                className={`${styles.dot} ${i === index ? styles.activeDot : ''}`}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>

          <div className={styles.buttons}>
            <button
              type="button"
              className={styles.nav}
              onClick={() => go(-1)}
              disabled={!canNavigate}
              aria-label="Depoimento anterior"
            >
              <span aria-hidden="true">&#8592;</span>
            </button>
            <button
              type="button"
              className={styles.nav}
              onClick={() => go(1)}
              disabled={!canNavigate}
              aria-label="Próximo depoimento"
            >
              <span aria-hidden="true">&#8594;</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
