import { plans, links } from '../../data/academyData';
import styles from './Plans.module.css';

export default function Plans() {
  return (
    <section id="planos" className={styles.plans} aria-labelledby="plans-title">
      <div className={styles.header}>
        <span className={styles.tag}>PLANOS & BENEFÍCIOS</span>
        <h2 id="plans-title" className={styles.heading}>
          Escolha o seu <span className="accent">Plano</span>
        </h2>
        <p className={styles.subheading}>
          Treine com liberdade, sem taxas surpresa e com estrutura de alta qualidade.
        </p>
      </div>

      <ul className={styles.list}>
        {plans.map((plan, index) => (
          <li
            key={plan.id}
            className={`${styles.item} reveal-on-scroll`}
            style={{ '--stagger': index }}
          >
            <a
              href={links.schedule}
              className={styles.planLink}
              aria-label={`Escolher ${plan.name}`}
            >
              <article className={styles.plan} aria-labelledby={`plan-${plan.id}`}>
                <div className={styles.frame}>
                  {plan.badge && <span className={styles.badge}>{plan.badge}</span>}
                </div>

                <div className={styles.photoWrapper}>
                  <img
                    className={styles.photo}
                    src={plan.image}
                    alt={plan.imageAlt}
                    width="130"
                    height="115"
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                <div className={styles.body}>
                  <h3 id={`plan-${plan.id}`} className={styles.name}>
                    {plan.name}
                  </h3>
                  <p className={styles.benefit}>{plan.benefit}</p>
                </div>

                <ul className={styles.modalities} aria-label="Modalidades incluídas">
                  {plan.modalities.map((m) => (
                    <li key={m.label} className={styles.modality}>
                      <span className={styles.icon}>
                        {m.icon && (
                          <img
                            src={m.icon}
                            alt=""
                            width="27"
                            height="16"
                            loading="lazy"
                            decoding="async"
                          />
                        )}
                      </span>
                      <span className={styles.modalityLabel}>{m.label}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
