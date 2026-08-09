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
            <span className={styles.eye}></span>
            <span className={styles.eye}></span>
          </div>
        </div>
        <div className={styles.neck}></div>
        <div className={styles.body}>
          <div className={styles.chestLight}></div>
        </div>
      </div>
      <div className={styles.speechBubble}>SYSTEM: OPERATIONAL</div>
    </div>
  );
}
