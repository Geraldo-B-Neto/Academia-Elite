import { hero } from '../../data/academyData';
import Button from '../ui/Button';
import styles from './Hero.module.css';

export default function Hero() {
  const hasVimeo = Boolean(hero.vimeoId);
  const desktopVideo = '/videos/hero-desktop.mp4';
  const mobileVideo = '/videos/hero-mobile.mp4';
  const hasVideo = Boolean(hero.videoSrc);
  const hasLocalVideo = true; // local videos always present

  return (
    <section id="inicio" className={styles.hero} aria-labelledby="hero-title">
      {/* Background Video — mobile + desktop sources */}
      <div className={styles.videoBackground} aria-hidden="true">
        {hasVimeo ? (
          <div className={styles.vimeoWrapper}>
            <iframe
              src={`https://player.vimeo.com/video/${hero.vimeoId}?background=1&autoplay=1&loop=1&byline=0&title=0&muted=1&autopause=0`}
              className={styles.vimeoIframe}
              frameBorder="0"
              allow="autoplay; fullscreen"
              allowFullScreen
              title="Vídeo de Fundo da Academia Elite"
            />
          </div>
        ) : (
          <video
            autoPlay
            loop
            muted
            playsInline
            className={styles.bgVideo}
            preload="metadata"
          >
            {/* Mobile source served first (narrower viewports) */}
            <source src={mobileVideo} media="(max-width: 767px)" type="video/mp4" />
            {/* Desktop source for wider viewports */}
            <source src={desktopVideo} type="video/mp4" />
          </video>
        )}

        <div className={styles.videoOverlay} />
        <div className={styles.ambientGlow} />
      </div>

      <div className={styles.container}>
        <div className={styles.eyebrow}>
          <span className={styles.pulseDot} aria-hidden="true" />
          <span>Academia Elite &bull; Patrocínio - MG</span>
        </div>

        <h1 id="hero-title" className={styles.title}>
          Transformamos treinos em <span className="accent">evolução real</span>
        </h1>

        <p className={styles.subtitle}>{hero.subtitle}</p>

        <div className={styles.actions}>
          <Button href={hero.primaryCta.href} className={styles.primaryCta}>
            {hero.primaryCta.label}
          </Button>
          <Button href={hero.secondaryCta.href} variant="outline" className={styles.secondaryCta}>
            {hero.secondaryCta.label}
          </Button>
        </div>

        <div className={styles.scrollIndicator} aria-hidden="true">
          <span className={styles.scrollMouse}>
            <span className={styles.scrollWheel} />
          </span>
          <span className={styles.scrollText}>Role para explorar</span>
        </div>
      </div>
    </section>
  );
}
