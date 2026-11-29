import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  getMemberBySlug,
  getModalitiesForMember,
  team,
  whatsappLink,
} from '../../data/academyData';
import Button from '../../components/ui/Button';
import Cta from '../../components/Cta/Cta';
import { ArrowLeftIcon, ArrowRightIcon, AwardIcon, CalendarIcon, CheckIcon, ShieldIcon } from '../../components/ui/Icons';
import NotFound from '../NotFound/NotFound';
import styles from './TrainerPage.module.css';

export default function TrainerPage() {
  const { slug } = useParams();
  const member = getMemberBySlug(slug);

  useEffect(() => {
    if (member) document.title = `${member.name} — Professores | Academia Elite`;
  }, [member]);

  if (!member) return <NotFound />;

  const [firstName, ...rest] = member.fullName.split(' ');
  const modalities = getModalitiesForMember(member.id);
  const others = team.filter((m) => m.id !== member.id);
  const scheduleHref = whatsappLink(
    `Olá! Quero agendar uma aula experimental com ${member.name} na Academia Elite.`,
  );

  return (
    <article className={styles.page} aria-labelledby="trainer-name">
      {/* ---------- Hero ---------- */}
      <header className={styles.hero}>
        <div className={styles.heroInner}>
          <nav className={styles.breadcrumb} aria-label="Você está em">
            <Link to="/">Início</Link>
            <span aria-hidden="true">/</span>
            <Link to="/#equipe">Equipe</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{member.name}</span>
          </nav>

          <div className={styles.heroGrid}>
            <div className={styles.portrait}>
              <div className={styles.portraitGlow} aria-hidden="true" />
              {member.image ? (
                <img
                  src={member.image}
                  alt={`Retrato de ${member.fullName}`}
                  width="402"
                  height="434"
                  decoding="async"
                  fetchPriority="high"
                />
              ) : (
                <span className={styles.portraitInitial} aria-hidden="true">
                  {member.name.charAt(0)}
                </span>
              )}
            </div>

            <div className={styles.intro}>
              <span className={styles.role}>{member.role}</span>
              <h1 id="trainer-name" className={styles.name}>
                {firstName} <span className="accent">{rest.join(' ')}</span>
              </h1>

              {member.cref && (
                <p className={styles.cref}>
                  <ShieldIcon width={16} height={16} />
                  {member.cref}
                </p>
              )}

              <ul className={styles.specialties} aria-label="Especialidades">
                {member.specialties.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>

              <p className={styles.bio}>{member.bio}</p>

              <div className={styles.heroActions}>
                <Button href={scheduleHref} className={styles.heroCta}>
                  Treinar com {member.name}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ---------- Destaques ---------- */}
      <section className={styles.section} aria-label="Informações">
        <div className={styles.facts}>
          <div className={styles.fact}>
            <AwardIcon className={styles.factIcon} />
            <div>
              <p className={styles.factLabel}>Na Academia Elite</p>
              <p className={styles.factValue}>{member.yearsAtElite}</p>
            </div>
          </div>
          <div className={styles.fact}>
            <CalendarIcon className={styles.factIcon} />
            <div>
              <p className={styles.factLabel}>Horário de atendimento</p>
              <p className={styles.factValue}>
                {member.schedule ?? 'Consulte os horários pelo WhatsApp'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Diferenciais ---------- */}
      <section className={styles.section} aria-labelledby="traits-title">
        <h2 id="traits-title" className={styles.sectionTitle}>
          Por que treinar com <span className="accent">{member.name}</span>
        </h2>
        <ul className={styles.traits}>
          {member.traits.map((t, i) => (
            <li key={t.label} className={`${styles.trait} reveal-on-scroll`} style={{ '--stagger': i }}>
              <span className={styles.traitIcon} aria-hidden="true">
                <CheckIcon width={18} height={18} />
              </span>
              <h3 className={styles.traitTitle}>{t.label}</h3>
              <p className={styles.traitText}>{t.desc}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- Modalidades que conduz ---------- */}
      {modalities.length > 0 && (
        <section className={styles.section} aria-labelledby="mods-title">
          <h2 id="mods-title" className={styles.sectionTitle}>
            Modalidades com <span className="accent">{member.name}</span>
          </h2>
          <ul className={styles.modalities}>
            {modalities.map((m) => (
              <li key={m.id}>
                <Link to={`/modalidades/${m.slug}`} className={styles.modality}>
                  <img src={m.image} alt="" width="339" height="202" loading="lazy" decoding="async" />
                  <span className={styles.modalityName}>{m.title}</span>
                  <ArrowRightIcon className={styles.modalityArrow} width={18} height={18} />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* ---------- Card oficial ---------- */}
      {member.profileCard && (
        <section className={styles.section} aria-labelledby="card-title">
          <h2 id="card-title" className={styles.sectionTitle}>
            Card de <span className="accent">apresentação</span>
          </h2>
          <figure className={styles.profileCard}>
            <img
              src={member.profileCard}
              alt={`Card de apresentação de ${member.fullName}: ${member.traits.map((t) => t.label).join(', ')}`}
              width="800"
              height="800"
              loading="lazy"
              decoding="async"
            />
          </figure>
        </section>
      )}

      {/* ---------- Outros professores ---------- */}
      <section className={styles.section} aria-labelledby="others-title">
        <h2 id="others-title" className={styles.sectionTitle}>
          Conheça outros <span className="accent">professores</span>
        </h2>
        <ul className={styles.others}>
          {others.map((m) => (
            <li key={m.id}>
              <Link to={`/professores/${m.slug}`} className={styles.other}>
                <span className={styles.otherPhoto}>
                  {m.image && <img src={m.image} alt="" width="201" height="217" loading="lazy" decoding="async" />}
                </span>
                <span className={styles.otherName}>{m.name}</span>
                <span className={styles.otherRole}>{m.role}</span>
              </Link>
            </li>
          ))}
        </ul>
        <Link to="/#equipe" className={styles.back}>
          <ArrowLeftIcon width={16} height={16} />
          Voltar para a equipe
        </Link>
      </section>

      <Cta
        id="agendar-professor"
        tag={`Aula experimental com ${member.name}`}
        title={`Treine com ${member.name}`}
        highlight="e sinta a diferença."
        subtitle={`Agende uma aula experimental gratuita e conheça na prática o método de ${member.name}. A gente confirma o melhor horário com você pelo WhatsApp.`}
        primaryCta={{ label: `Agendar com ${member.name}`, href: scheduleHref }}
        secondaryCta={{ label: 'Ver planos', href: '/#planos' }}
        showStats={false}
      />
    </article>
  );
}
