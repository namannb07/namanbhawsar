import SectionHeading from '../ui/SectionHeading';
import SkillBlock from '../ui/SkillBlock';
import { skillGroups } from '@/data/skills';
import styles from './About.module.css';

export default function About() {
  return (
    <section id="about" className="section wrap reveal">
      <SectionHeading command="cat about.md" titlePrefix="About" accentTitle="Me" />

      <div className={styles.aboutGrid}>
        <div className={styles.aboutText}>
          <p>
            Building intelligent vision systems where cutting-edge artificial intelligence meets industrial automation.
            My focus is on transforming complex visual data into robust, real-time automated solutions.
          </p>
          <p>
            With a strong emphasis on edge deployment, I specialize in bridging the gap between advanced deep learning
            architectures — such as Vision Transformers and CNNs — and physical hardware. From optimizing models with
            TensorRT and DeepStream to seamless PLC integration, I architect end-to-end systems designed for high-performance,
            precision, and scalability.
          </p>
          <div className={styles.aboutLinks}>
            <a
              className={styles.pillLink}
              href="https://github.com/namannb07"
              target="_blank"
              rel="noopener noreferrer"
            >
              ↳ GitHub
            </a>
            <a
              className={styles.pillLink}
              href="https://www.linkedin.com/in/naman-bhawsar-62285b33a"
              target="_blank"
              rel="noopener noreferrer"
            >
              ↳ LinkedIn
            </a>
          </div>
        </div>

        <div className={styles.skillsCol}>
          {skillGroups.map((group, index) => (
            <SkillBlock key={index} title={group.category} items={group.items} />
          ))}
        </div>
      </div>
    </section>
  );
}
