import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="wrap">
        <div className={styles.footInner}>
          <div className={styles.footLogo}>NB_ // naman bhawsar</div>
          <div className={styles.footLinks}>
            <a href="#about">about</a>
            <a href="#projects">projects</a>
            <a href="#experience">experience</a>
            <a href="#education">education</a>
            <a href="#contact">contact</a>
          </div>
        </div>
        <div className={styles.footCopy}>
          © {new Date().getFullYear()} Naman Bhawsar. All rights reserved. Built with Next.js &amp; CSS Modules.
        </div>
      </div>
    </footer>
  );
}
