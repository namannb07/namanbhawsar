'use client';

import { useState, useRef, FormEvent } from 'react';
import emailjs from '@emailjs/browser';
import SectionHeading from '../ui/SectionHeading';
import styles from './Contact.module.css';

export default function Contact() {
  const formRef = useRef<HTMLFormElement | null>(null);
  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{
    type: 'success' | 'error' | null;
    text: string;
  }>({ type: null, text: '' });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    setLoading(true);
    setStatusMsg({ type: null, text: '' });

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || 'YOUR_SERVICE_ID';
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || 'YOUR_TEMPLATE_ID';
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || 'YOUR_PUBLIC_KEY';

    try {
      if (
        serviceId === 'YOUR_SERVICE_ID' ||
        templateId === 'YOUR_TEMPLATE_ID' ||
        publicKey === 'YOUR_PUBLIC_KEY'
      ) {
        // Mock fallback if env vars not configured yet
        await new Promise((resolve) => setTimeout(resolve, 1200));
        setStatusMsg({
          type: 'success',
          text: '[SYSTEM]: Message simulated! Configure .env.local with EmailJS keys for live sending.',
        });
      } else {
        await emailjs.sendForm(serviceId, templateId, formRef.current, publicKey);
        setStatusMsg({
          type: 'success',
          text: '[SYSTEM]: Message transmitted successfully! I will reach out soon.',
        });
      }
      formRef.current.reset();
    } catch (error) {
      console.error('EmailJS Error:', error);
      setStatusMsg({
        type: 'error',
        text: '[ERROR]: Transmission failed. Please try emailing directly.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="section wrap reveal">
      <SectionHeading
        command="./contact.sh --run"
        titlePrefix="Get In"
        accentTitle="Touch"
      />

      <div className={styles.contactBox}>
        <div className={styles.contactEyebrow}>[ OPEN TO WORK ]</div>
        <h2 className={styles.contactTitle}>
          Got a project
          <br />
          in mind?
        </h2>
        <p className={styles.contactSub}>
          I&apos;m currently open for new opportunities, research collaborations, or edge AI projects.
          Send a direct transmission below!
        </p>

        <form ref={formRef} onSubmit={handleSubmit} className={styles.contactForm}>
          <div className={styles.formGroup}>
            <label htmlFor="user_name">$ input --name</label>
            <input
              type="text"
              id="user_name"
              name="user_name"
              required
              placeholder="e.g. Alex Mercer"
              className={styles.inputField}
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="user_email">$ input --email</label>
            <input
              type="email"
              id="user_email"
              name="user_email"
              required
              placeholder="alex@company.com"
              className={styles.inputField}
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="message">$ input --message</label>
            <textarea
              id="message"
              name="message"
              required
              rows={4}
              placeholder="Tell me about your project or opportunity..."
              className={styles.inputField}
            ></textarea>
          </div>

          {statusMsg.text && (
            <div
              className={`${styles.statusAlert} ${
                statusMsg.type === 'success' ? styles.success : styles.error
              }`}
            >
              {statusMsg.text}
            </div>
          )}

          <div className={styles.contactBtns}>
            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary"
            >
              {loading ? 'Transmitting...' : 'Transmit Message'}
            </button>
            <a
              href="https://www.linkedin.com/in/naman-bhawsar-62285b33a"
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
            >
              LinkedIn
            </a>
          </div>
        </form>
      </div>
    </section>
  );
}
