import styles from './SkillBlock.module.css';

interface SkillBlockProps {
  title: string;
  items: string[];
}

export default function SkillBlock({ title, items }: SkillBlockProps) {
  return (
    <div className={styles.skillBlock}>
      <div className={styles.title}>
        <span className={styles.prefix}>#</span> {title}
      </div>
      <div className={styles.chipRow}>
        {items.map((item, idx) => (
          <span key={idx} className={styles.chip}>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}