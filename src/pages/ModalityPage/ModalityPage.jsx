import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getModalityBySlug, getResponsibles, modalities, whatsappLink } from '../../data/academyData';
import Button from '../../components/ui/Button';
import Cta from '../../components/Cta/Cta';
import { ArrowRightIcon, CheckIcon } from '../../components/ui/Icons';
import NotFound from '../NotFound/NotFound';
import styles from './ModalityPage.module.css';

export default function ModalityPage() {
  const { slug } = useParams();
  const modality = getModalityBySlug(slug);

  useEffect(() => {
    if (modality) document.title = `${modality.title} — Modalidades | Academia Elite`;
  }, [modality]);

  if (!modality) return <NotFound />;

  const responsibles = getResponsibles(modality);
  const others = modalities.filter((m) => m.id !== modality.id);
  const scheduleHref = whatsappLink(
    `Olá! Quero agendar uma aula experimental de ${modality.title} na Academia Elite.`,
  );

  return (
    <article className={styles.page} aria-labelledby="modality-title">
      {/* ---------- Hero ---------- */}
      <header className={styles.hero}>
        <img
          className={styles.heroImage}
          src={modality.image}
          alt={modality.imageAlt}
          decoding="async"
          fetchPriority="high"
        />
        <div className={styles.heroOverlay} aria-hidden="true" />

        <div className={styles.heroInner}>
          <nav className={styles.breadcrumb} aria-label="Você está em">
            <Link to="/">Início</Link>
            <span aria-hidden="true">/</span>
            <Link to="/#modalidades">Modalidades</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{modality.title}</span>
          </nav>

          <span className={styles.tag}>Modalidade</span>
          <h1 id="modality-title" className={styles.title}>
            {modality.title}
          </h1>
          <p className={styles.headline}>{modality.headline}</p>

          <div className={styles.heroActions}>
            <Button href={scheduleHref} className={styles.heroCta}>
              Agendar aula experimental
            </Button>
            <Button href="#responsaveis" variant="outline" className={styles.heroCta}>
              Conhecer os professores
            </Button>
          </div>
        </div>
      </header>

      {/* ---------- Sobre + benefícios ---------- */}
      <section className={styles.section} aria-labelledby="about-title">
        <div className={styles.aboutGrid}>
          <div>
            <h2 id="about-title" className={styles.sectionTitle}>
              Sobre a <span className="accent">modalidade</span>
            </h2>
            <p className={styles.lead}>{modality.description}</p>
            <p className={styles.text}>{modality.longDescription}</p>
          </div>

          <div className={styles.benefitsCard}>
            <h2 className={styles.benefitsTitle}>O que você ganha</h2>
            <ul className={styles.benefits}>
              {modality.benefits.map((b) => (
                <li key={b}>
                  <span className={styles.benefitIcon} aria-hidden="true">
                    <CheckIcon width={14} height={14} />
                  </span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ---------- Outras modalidades ---------- */}
      <section className={styles.section} aria-labelledby="others-title">
        <h2 id="others-title" className={styles.sectionTitle}>
          Outras <span className="accent">modalidades</span>
        </h2>
        <ul className={styles.others}>
          {others.map((m) => (
            <li key={m.id}>
              <Link to={`/modalidades/${m.slug}`} className={styles.other}>
                <img src={m.image} alt="" width="339" height="202" loading="lazy" decoding="async" />
                <span>{m.title}</span>
                <ArrowRightIcon width={16} height={16} className={styles.otherArrow} />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- Responsáveis ---------- */}
      <section id="responsaveis" className={styles.section} aria-labelledby="team-title">
        <h2 id="team-title" className={styles.sectionTitle}>
          Profissionais <span className="accent">responsáveis</span>
        </h2>
        <p className={styles.sectionLead}>
          Quem conduz as aulas de {modality.title} e acompanha a sua evolução de perto.
        </p>
        <ul className={styles.team}>
          {responsibles.map((member, i) => (
            <li key={member.id} className="reveal-on-scroll" style={{ '--stagger': i }}>
              <Link
                to={`/professores/${member.slug}`}
                className={styles.member}
                aria-label={`Ver perfil de ${member.fullName}`}
              >
                <span className={styles.memberPhoto}>
                  {member.image && (
                    <img src={member.image} alt="" width="201" height="217" loading="lazy" decoding="async" />
                  )}
                </span>
                <span className={styles.memberInfo}>
                  <span className={styles.memberRole}>{member.role}</span>
                  <span className={styles.memberName}>{member.fullName}</span>
                  <span className={styles.memberSpecialties}>{member.specialties.join(' • ')}</span>
                  <span className={styles.memberMore}>
                    Ver perfil <ArrowRightIcon width={14} height={14} />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Cta
        id="agendar-modalidade"
        tag={`Primeira aula de ${modality.title} grátis`}
        title={`Experimente ${modality.title}`}
        highlight="sem compromisso."
        subtitle={`Agende sua aula experimental de ${modality.title}, conheça os professores e a estrutura da Elite. É só chamar no WhatsApp.`}
        primaryCta={{ label: 'Agendar aula experimental', href: scheduleHref }}
        secondaryCta={{ label: 'Ver planos', href: '/#planos' }}
        showStats={false}
      />
    </article>
  );
}
