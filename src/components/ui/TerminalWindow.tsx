import styles from './TerminalWindow.module.css';

export default function TerminalWindow() {
  return (
    <div className={styles.term}>
      <div className={styles.termBar}>
        <span className={styles.dotRed}></span>
        <span className={styles.dotYellow}></span>
        <span className={styles.dotGreen}></span>
        <div className={styles.termTitle}>naman@edge-ai: ~</div>
      </div>
      <div className={styles.termBody}>
        <div className={styles.l1}>
          $ <span>cat</span> role.json
        </div>
        <div className={styles.out}>&#123;</div>
        <div className={styles.out}>
          &nbsp;&nbsp;<span className={styles.key}>"focus"</span>: <span className={styles.val}>"Computer Vision + Edge AI"</span>,
        </div>
        <div className={styles.out}>
          &nbsp;&nbsp;<span className={styles.key}>"deploy_target"</span>: <span className={styles.val}>"NVIDIA Jetson"</span>,
        </div>
        <div className={styles.out}>
          &nbsp;&nbsp;<span className={styles.key}>"status"</span>: <span className={styles.val}>"shipping to production"</span>
        </div>
        <div className={styles.out}>&#125;</div>
      </div>
    </div>
  );
}
