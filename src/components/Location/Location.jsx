import { location } from '../../data/academyData';
import Button from '../ui/Button';
import styles from './Location.module.css';

export default function Location() {
  const mapsExternalUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location.address)}`;

  return (
    <section id="localizacao" className={`${styles.location} reveal-on-scroll`} aria-labelledby="location-title">
      <div className={styles.inner}>
        <div className={styles.header}>
          <span className={styles.tag}>LOCALIZAÇÃO</span>
          <h2 id="location-title" className={styles.title}>
            {location.title}
          </h2>
          <address className={styles.address}>
            <svg className={styles.pinIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>{location.address}</span>
          </address>
          <div className={styles.action}>
            <Button
              href={mapsExternalUrl}
              variant="outline"
              className={styles.mapBtn}
            >
              Abrir no Google Maps
            </Button>
          </div>
        </div>

        <div className={styles.mapCard}>
          <iframe
            src={location.mapEmbedUrl}
            title={`Mapa: ${location.address}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
