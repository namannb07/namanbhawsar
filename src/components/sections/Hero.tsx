'use client';

import { useState, useEffect } from 'react';
import TerminalWindow from '../ui/TerminalWindow';
import PixelMascot from '../ui/PixelMascot';
import styles from './Hero.module.css';

export default function Hero() {
  const line1Full = "Hello, I'm";
  const line2Full = "Naman Bhawsar";

  const [line1, setLine1] = useState('');
  const [line2, setLine2] = useState('');
  const [isLine1Done, setIsLine1Done] = useState(false);

  useEffect(() => {
    let index1 = 0;
    let index2 = 0;

    const timer1 = setInterval(() => {
      if (index1 < line1Full.length) {
        setLine1(line1Full.slice(0, index1 + 1));
        index1++;
      } else {
        clearInterval(timer1);
        setIsLine1Done(true);

        setTimeout(() => {
          const timer2 = setInterval(() => {
            if (index2 < line2Full.length) {
              setLine2(line2Full.slice(0, index2 + 1));
              index2++;
            } else {
              clearInterval(timer2);
            }
          }, 70);
        }, 200);
      }
    }, 60);

    return () => {
      clearInterval(timer1);
    };
  }, []);

  return (
    <header className={`${styles.hero} wrap`}>
      <div className={styles.heroBadge}>
        <span className={styles.led}></span>AVAILABLE FOR OPPORTUNITIES
      </div>
      <div className={styles.heroPre}>$ whoami</div>
      <h1 className={styles.heroTitle}>
        <span>{line1}</span>
        {isLine1Done && <br />}
        {isLine1Done && <span className={styles.name}>{line2}</span>}
        <span className={styles.cursor}>&nbsp;</span>
      </h1>
      <p className={styles.heroSub}>
        An AI Engineer and passionate developer specializing in industrial computer vision,
        object detection, and edge AI deployment — turning pixels into production systems.
      </p>
      <div className={styles.heroBtns}>
        <a href="#projects" className="btn btn-primary">
          View My Work
        </a>
        <a href="#contact" className="btn">
          Contact Me
        </a>
      </div>

      <div className={`${styles.heroWidgetGrid} reveal`}>
        <TerminalWindow />
        <div className={styles.mascotContainer}>
          <PixelMascot />
        </div>
      </div>
    </header>
  );
}
