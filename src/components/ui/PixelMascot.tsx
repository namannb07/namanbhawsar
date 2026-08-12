import styles from './PixelMascot.module.css';

export default function PixelMascot() {
  return (
    <div className={styles.mascotWrapper} title="AI Assistant Bot">
      <div className={styles.pixelBot}>
        <div className={styles.antenna}>
          <div className={styles.orb}></div>
        </div>
        <div className={styles.head}>
          <div className={styles.visor}>
            <div className={styles.eyeSocket}>
              <span className={styles.eye}></span>
            </div>
            <div className={styles.eyeSocket}>
              <span className={styles.eye}></span>
            </div>
          </div>
        </div>
        <div className={styles.neck}></div>
        <div className={styles.body}>
          <div className={styles.chestLight} title="Robot Heart Core">
            <svg
              className={styles.heartIcon}
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>
        </div>
      </div>
      <div className={styles.speechBubble}>SYSTEM: OPERATIONAL</div>
    </div>
  );
}
