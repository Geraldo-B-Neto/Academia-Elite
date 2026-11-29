import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import styles from './NotFound.module.css';

export default function NotFound() {
  useEffect(() => {
    document.title = 'Página não encontrada | Academia Elite';
  }, []);

  return (
    <section className={styles.notFound} aria-labelledby="nf-title">
      <p className={styles.code}>404</p>
      <h1 id="nf-title" className={styles.title}>
        Página não <span className="accent">encontrada</span>
      </h1>
      <p className={styles.text}>O endereço pode ter mudado. Que tal voltar e continuar treinando?</p>
      <Link to="/" className={styles.link}>
        Voltar para o início
      </Link>
    </section>
  );
}
