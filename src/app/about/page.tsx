/* eslint-disable @next/next/no-img-element */
"use client";

import { motion } from "framer-motion";
import content from "@/data/content.json";
import styles from "./about.module.css";
import { CheckCircle2 } from "lucide-react";

export default function About() {
  return (
    <div className={styles.aboutPage}>
      {/* Header */}
      <section className={styles.pageHeader}>
        <div className="container">
          <motion.h1 
            className="heading-xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            About <span className="text-accent">32 Lives</span>
          </motion.h1>
          <motion.p 
            className="text-lg"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Transforming the dental experience with empathy and excellence.
          </motion.p>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding">
        <div className={`container ${styles.storyGrid}`}>
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={styles.storyContent}
          >
            <h2 className="heading-lg">Our Story</h2>
            <p className="text-lg" style={{ marginTop: '1.5rem', marginBottom: '1.5rem' }}>
              Going to the dentist has never been one of life&apos;s greatest joys. Whether it&apos;s having cavities filled, braces applied or more serious dental procedures such as root canals, it&apos;s not the kind of motivation that has most people skipping happily to the dentist&apos;s office.
            </p>
            <p className="text-lg" style={{ marginBottom: '2rem' }}>
              We created 32 Lives to change that. Dr. Dron Lakhani and Dr. Jigna Lakhani envisioned a clinic where world-class treatment meets uncompromising hygiene, delivered in an environment that puts the patient completely at ease.
            </p>
            <ul className={styles.valuesList}>
              <li><CheckCircle2 color="var(--accent-primary)" /> Uncompromising Hygiene Standards</li>
              <li><CheckCircle2 color="var(--accent-primary)" /> Advanced Painless Dentistry</li>
              <li><CheckCircle2 color="var(--accent-primary)" /> Honest, Transparent Consultation</li>
            </ul>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className={styles.imageContainer}
          >
            <img 
              src="/images/WhatsApp_Image_2021-01-15_at_6.02.52_PM.jpeg" 
              alt="Our Clinic"
              style={{ objectFit: 'cover', width: '100%', height: '100%' }} 
            />
          </motion.div>
        </div>
      </section>

      {/* Dentists Section */}
      <section className={`section-padding ${styles.dentistsSection}`}>
        <div className="container">
          <div className="text-center" style={{ marginBottom: '4rem' }}>
            <h2 className="heading-lg">Meet Our Specialists</h2>
          </div>
          <div className={styles.dentistGrid}>
            {content.dentists.map((dentist, i) => (
              <motion.div 
                key={dentist.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className={`glass-panel ${styles.dentistCard}`}
              >
                <div className={styles.dentistAvatar}></div>
                <h3>{dentist.name}</h3>
                <p className={styles.specialty}>{dentist.specialty}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
