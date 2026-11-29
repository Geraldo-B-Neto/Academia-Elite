import { useEffect, useRef, useState } from 'react';
import { manifesto } from '../../data/academyData';
import styles from './Manifesto.module.css';

export default function Manifesto() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Split all text into individual words preserving highlights
  const words = [];
  manifesto.forEach((part) => {
    const rawWords = part.text.split(/(\s+)/);
    rawWords.forEach((word) => {
      if (word.trim().length > 0) {
        words.push({ text: word, highlight: !!part.highlight });
      }
    });
  });

  return (
    <section
      id="manifesto"
      ref={sectionRef}
      className={`${styles.manifesto} ${isVisible ? styles.revealed : ''}`}
      aria-labelledby="manifesto-title"
    >
      <div className={styles.container}>
        <div className={styles.eyebrow}>
          <span className={styles.tagDot} aria-hidden="true" />
          <span>Nosso Manifesto</span>
        </div>

        <h2 id="manifesto-title" className={styles.title}>
          {words.map((item, index) => (
            <span key={index} className={styles.wordWrapper}>
              <span
                className={`${styles.word} ${item.highlight ? styles.highlight : ''}`}
                style={{ '--i': index }}
              >
                {item.text}
              </span>
              {' '}
            </span>
          ))}
        </h2>

        <div className={styles.divider} aria-hidden="true">
          <span className={styles.dividerLine} />
          <span className={styles.dividerGlow} />
        </div>
      </div>
    </section>
  );
}
