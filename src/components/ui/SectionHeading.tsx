import styles from './SectionHeading.module.css';

interface SectionHeadingProps {
  command: string;
  titlePrefix: string;
  accentTitle: string;
}

export default function SectionHeading({
  command,
  titlePrefix,
  accentTitle,
}: SectionHeadingProps) {
  return (
    <header className={styles.container}>
      <div className={styles.cmdHeading}>
        <span className={styles.prompt}>$</span> {command}
      </div>
      <h2 className="section-title">
        {titlePrefix} <span className="accent">{accentTitle}</span>
      </h2>
    </header>
  );
}
