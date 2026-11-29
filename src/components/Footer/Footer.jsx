import { Link } from 'react-router-dom';
import { brand, footerData } from '../../data/academyData';
import styles from './Footer.module.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.brandSection}>
          <Link to="/" className={styles.logo} aria-label={`${brand.name} — início`}>
            <img src={brand.logo} alt={brand.name} width="140" height="50" loading="lazy" />
          </Link>
          <p className={styles.about}>{footerData.about}</p>
        </div>

        <div className={styles.divider} />

        <div className={styles.grid}>
          <div className={styles.col}>
            <h3 className={styles.colTitle}>Horários de Treino</h3>
            <ul className={styles.hoursList}>
              {footerData.hours.map((item, idx) => (
                <li key={idx} className={styles.hoursItem}>
                  <span className={styles.hoursDays}>{item.days}</span>
                  <span className={styles.hoursTime}>{item.time}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.col}>
            <h3 className={styles.colTitle}>Navegação</h3>
            <ul className={styles.linksList}>
              {footerData.navLinks.map((link, idx) => (
                <li key={idx}>
                  <Link to={link.href} className={styles.link}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.col}>
            <h3 className={styles.colTitle}>Contato & Endereço</h3>
            <p className={styles.addressText}>{footerData.contact.address}</p>
            <div className={styles.contactLinks}>
              <a
                href={footerData.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.contactBtn}
              >
                <span>WhatsApp: {footerData.contact.whatsappLabel}</span>
              </a>
              <a
                href={footerData.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
              >
                Instagram: {footerData.contact.instagram}
              </a>
            </div>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <p className={styles.copy}>
            &copy; {currentYear} {brand.name}. Todos os direitos reservados.
          </p>
          <p className={styles.subcopy}>
            Construído para quem leva a evolução a sério.
          </p>
        </div>
      </div>
    </footer>
  );
}
