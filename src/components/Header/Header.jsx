import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { brand, links } from '../../data/academyData';
import styles from './Header.module.css';

/* "/#secao" funciona tanto na home quanto nas páginas internas */
const navItems = [
  { label: 'Início', to: '/#inicio' },
  { label: 'Modalidades', to: '/#modalidades' },
  { label: 'Professores', to: '/#equipe' },
  { label: 'Planos', to: '/#planos' },
  { label: 'Depoimentos', to: '/#depoimentos' },
  { label: 'Localização', to: '/#localizacao' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // fecha o menu ao trocar de página
  useEffect(() => setMenuOpen(false), [pathname]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.inner}>
        <Link to="/" className={styles.logo} aria-label={`${brand.name} — início`} onClick={closeMenu}>
          <img
            src={brand.logo}
            alt={brand.name}
            width="135"
            height="48"
            decoding="async"
            fetchPriority="high"
          />
        </Link>

        <nav
          id="primary-navigation"
          className={`${styles.nav} ${menuOpen ? styles.navOpen : ''}`}
          aria-label="Navegação principal"
        >
          <ul className={styles.navList}>
            {navItems.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className={styles.navLink} onClick={closeMenu}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className={styles.mobileActions}>
            <a
              href={links.schedule}
              className={styles.navCta}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
            >
              Aula Experimental
            </a>
          </div>
        </nav>

        <div className={styles.actions}>
          <a href={links.schedule} className={styles.headerBtn} target="_blank" rel="noopener noreferrer">
            Matricule-se
          </a>

          <button
            type="button"
            className={`${styles.hamburger} ${menuOpen ? styles.hamburgerActive : ''}`}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            aria-label={menuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
          >
            <span className={styles.bar} />
            <span className={styles.bar} />
            <span className={styles.bar} />
          </button>
        </div>
      </div>
    </header>
  );
}
