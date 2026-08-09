import SectionHeading from '../ui/SectionHeading';
import { educationList } from '@/data/education';
import styles from './Education.module.css';

export default function Education() {
  return (
    <section id="education" className="section wrap reveal">
      <SectionHeading
        command="cat education.log"
        titlePrefix="My"
        accentTitle="Education"
      />

      <div className={styles.eduList}>
        {educationList.map((item) => (
          <div key={item.id} className={styles.eduItem}>
            <div className={styles.eduDate}>{item.duration}</div>
            <div className={styles.eduLine}>
              <div className={styles.eduDot}></div>
            </div>
            <div className={styles.eduBody}>
              <div className={styles.eduDegree}>{item.degree}</div>
              <div className={styles.eduSchool}>{item.school}</div>
              <span className={styles.eduScore}>{item.score}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
