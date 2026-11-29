import { ctaSection } from '../../data/academyData';
import SmartLink from '../ui/SmartLink';
import { ArrowRightIcon, CheckIcon, WhatsAppIcon } from '../ui/Icons';
import styles from './Cta.module.css';

/**
 * CTA de conversão reutilizável. Sem props, usa o conteúdo padrão de `ctaSection`;
 * nas páginas internas recebe título/mensagem personalizados.
 */
export default function Cta({
  tag = ctaSection.tag,
  title = ctaSection.title,
  highlight = ctaSection.highlight,
  subtitle = ctaSection.subtitle,
  primaryCta = ctaSection.primaryCta,
  secondaryCta = ctaSection.secondaryCta,
  steps = ctaSection.steps,
  highlights = ctaSection.highlights,
  stats = ctaSection.stats,
  showStats = true,
  id = 'agendar',
}) {
  const titleId = `${id}-title`;

  return (
    <section id={id} className={`${styles.cta} reveal-on-scroll`} aria-labelledby={titleId}>
      <div className={styles.card}>
        <div className={styles.glow} aria-hidden="true" />

        <div className={styles.intro}>
          <span className={styles.tag}>
            <span className={styles.pulse} aria-hidden="true" />
            {tag}
          </span>
          <h2 id={titleId} className={styles.title}>
            {title} {highlight && <span className="accent">{highlight}</span>}
          </h2>
          <p className={styles.subtitle}>{subtitle}</p>
        </div>

        {steps?.length > 0 && (
          <ol className={styles.steps} aria-label="Como funciona">
            {steps.map((step, i) => (
              <li key={step.title} className={styles.step}>
                <span className={styles.stepNumber} aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <p className={styles.stepTitle}>{step.title}</p>
                  <p className={styles.stepText}>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        )}

        <div className={styles.actions}>
          <SmartLink href={primaryCta.href} className={styles.primary}>
            <WhatsAppIcon className={styles.primaryIcon} />
            <span>{primaryCta.label}</span>
            <ArrowRightIcon className={styles.primaryArrow} width={18} height={18} />
          </SmartLink>
          {secondaryCta && (
            <SmartLink href={secondaryCta.href} className={styles.secondary}>
              {secondaryCta.label}
            </SmartLink>
          )}
        </div>

        {highlights?.length > 0 && (
          <ul className={styles.highlights}>
            {highlights.map((text) => (
              <li key={text}>
                <CheckIcon width={16} height={16} className={styles.check} />
                {text}
              </li>
            ))}
          </ul>
        )}
      </div>

      {showStats && stats?.length > 0 && (
        <dl className={styles.stats}>
          {stats.map((s) => (
            <div key={s.label} className={styles.stat}>
              <dt className={styles.statLabel}>{s.label}</dt>
              <dd className={styles.statValue}>{s.value}</dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  );
}
