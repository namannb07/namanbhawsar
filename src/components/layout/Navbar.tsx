'use client';

import { useState } from 'react';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className={styles.nav}>
      <div className={styles.navInner}>
        <div className={styles.logo}>
          <span className={styles.dot}></span>Naman
        </div>

        <button
          className={styles.burger}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div className={`${styles.navLinks} ${isOpen ? styles.open : ''}`}>
          <a href="#about" onClick={() => setIsOpen(false)}>about</a>
          <a href="#projects" onClick={() => setIsOpen(false)}>projects</a>
          <a href="#experience" onClick={() => setIsOpen(false)}>experience</a>
          <a href="#education" onClick={() => setIsOpen(false)}>education</a>
          <a
            href="#contact"
            className={styles.navCta}
            onClick={() => setIsOpen(false)}
          >
            contact
          </a>
        </div>
      </div>
    </nav>
  );
}
