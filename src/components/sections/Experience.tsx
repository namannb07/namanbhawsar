import SectionHeading from '../ui/SectionHeading';
import { experiences } from '@/data/experience';
import styles from './Experience.module.css';

export default function Experience() {
  return (
    <section id="experience" className="section wrap reveal">
      <SectionHeading
        command="cat experience.log"
        titlePrefix="Work"
        accentTitle="Experience"
      />

      <div className={styles.expList}>
        {experiences.map((exp) => (
          <div key={exp.id} className={styles.expItem}>
            <div className={styles.expDate}>{exp.duration}</div>
            <div className={styles.expLine}>
              <div className={styles.expDot}></div>
            </div>
            <div className={styles.expBody}>
              <div className={styles.expRole}>{exp.role}</div>
              <div className={styles.expCompany}>{exp.company}</div>
              <ul className={styles.expDesc}>
                {exp.description.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
              <div className={styles.expSkills}>
                {exp.skills.map((skill, sIdx) => (
                  <span key={sIdx} className={styles.expSkillTag}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
