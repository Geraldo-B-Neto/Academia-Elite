import { Link } from 'react-router-dom';
import { team } from '../../data/academyData';
import styles from './Team.module.css';

export default function Team() {
  return (
    <section id="equipe" className={styles.team} aria-labelledby="team-title">
      <div className={styles.header}>
        <span className={styles.tag}>CORPO TÉCNICO</span>
        <h2 id="team-title" className={styles.heading}>
          Nossa <span className="accent">Equipe</span>
        </h2>
        <p className={styles.subheading}>
          Profissionais dedicados a orientar, motivar e transformar sua performance.
        </p>
      </div>

      <ul className={styles.grid}>
        {team.map((member, index) => (
          <li
            key={member.id}
            className={`${styles.cell} reveal-on-scroll`}
            style={{ '--stagger': index % 4 }}
          >
            <Link
              to={`/professores/${member.slug}`}
              className={styles.link}
              aria-label={`Ver perfil de ${member.name}${member.role ? `, ${member.role}` : ''}`}
            >
              <div className={styles.card} aria-hidden="true" />
              {member.image && (
                <img
                  className={styles.photo}
                  src={member.image}
                  alt=""
                  width="201"
                  height="217"
                  loading="lazy"
                  decoding="async"
                />
              )}
              <div className={styles.info}>
                <p className={styles.name}>{member.name}</p>
                {member.role && <span className={styles.role}>{member.role}</span>}
              </div>
              <span className={styles.more} aria-hidden="true">
                Ver perfil →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
