/* eslint-disable @next/next/no-img-element */
"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Phone } from "lucide-react";
import styles from "./page.module.css";
import TextReveal from "@/components/ui/TextReveal";
import content from "@/data/content.json";

export default function Home() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <>
      <section className={styles.hero}>
        <motion.div style={{ y, opacity }} className={styles.heroBg}>
          <img 
            src="/images/slide-1-img.png" 
            alt="32 Lives Clinic Background" 
            className={styles.heroBgImage} 
          />
          <div className={styles.heroGradient}></div>
        </motion.div>

        {/* Floating Ambient Images */}
        <motion.div 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className={`${styles.floatingImg} ${styles.floatingImg1}`}
        >
          <img src="/images/2.jpg" alt="Dental Care" className="premium-image" style={{width: '100%', height: '100%', objectFit: 'cover'}} />
        </motion.div>

        <motion.div 
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.3, ease: "easeOut" }}
          className={`${styles.floatingImg} ${styles.floatingImg2}`}
        >
          <img src="/images/slide-3-img.png" alt="Happy Patient" className="premium-image" style={{width: '100%', height: '100%', objectFit: 'cover'}} />
        </motion.div>

        <div className={styles.heroContainer}>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className={styles.heroSubtitle}
          >
            Est. 2005 • Jodhpur
          </motion.p>
          
          <TextReveal 
            text="Redefining the Art of Dentistry" 
            className="heading-xl"
            delay={0.2}
          />
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className={styles.heroDesc}
          >
            {content.tagline}
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className={styles.heroActions}
          >
            <Link href="/contact" className="btn-primary">
              Book Consultation
            </Link>
            <Link href="/services" className="btn-outline">
              Explore Treatments
            </Link>
          </motion.div>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <TextReveal text="Excellence in Every Detail." className="heading-lg" />
            <p className="text-lg" style={{ marginTop: '2rem' }}>
              We bring together world-class specialists, state-of-the-art technology, 
              and a philosophy of uncompromising quality.
            </p>
          </div>

          <div className="bento-grid">
            <Link href="/services#implants" className={`${styles.bentoItem} ${styles.bentoGridLarge}`}>
              <img src="/images/1.jpg" alt="Implants" className={styles.bentoBg} />
              <div className={styles.bentoContent}>
                <img src="/images/implant.png" alt="Implant Icon" className={styles.bentoIcon} />
                <h3 className={`${styles.bentoTitle} font-serif`}>Dental Implants</h3>
                <p className="text-secondary">Precision-engineered titanium implants that permanently restore your smile&apos;s form and function.</p>
              </div>
            </Link>

            <Link href="/services#cosmetic" className={`${styles.bentoItem} ${styles.bentoGridSmall}`}>
              <img src="/images/teeth_white.png" alt="Cosmetic" className={styles.bentoBg} />
              <div className={styles.bentoContent}>
                <img src="/images/cosmetic.png" alt="Cosmetic Icon" className={styles.bentoIcon} />
                <h3 className={`${styles.bentoTitle} font-serif`}>Aesthetics</h3>
                <p className="text-secondary">Bespoke smile makeovers and whitening.</p>
              </div>
            </Link>

            <Link href="/services#orthodontics" className={`${styles.bentoItem} ${styles.bentoGridSmall}`}>
              <img src="/images/3.jpg" alt="Orthodontics" className={styles.bentoBg} />
              <div className={styles.bentoContent}>
                <img src="/images/braces.png" alt="Braces Icon" className={styles.bentoIcon} />
                <h3 className={`${styles.bentoTitle} font-serif`}>Orthodontics</h3>
                <p className="text-secondary">Invisible aligners and advanced braces.</p>
              </div>
            </Link>

            <Link href="/services" className={`${styles.bentoItem} ${styles.bentoGridLarge}`} style={{ background: 'var(--bg-secondary)' }}>
              <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
                <h3 className="heading-md font-serif" style={{ marginBottom: '1.5rem', color: 'var(--accent-gold)' }}>View All Services</h3>
                <div style={{ width: '60px', height: '60px', borderRadius: '50%', border: '1px solid var(--accent-gold)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <ArrowRight style={{ color: 'var(--accent-gold)' }} />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.section} style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className={styles.trustGrid}>
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
              className={styles.trustContent}
            >
              <h2 className="heading-lg">A Legacy of <br/><span className="text-gold">Perfect Smiles</span></h2>
              <p className="text-lg">
                Since 2005, Dr. Saurabh Khandelwal and Dr. Shruti Khandelwal have transformed 
                thousands of lives through their dedication to aesthetic and restorative dentistry. 
                Our clinic is built on the foundation of trust, extreme hygiene protocols, and 
                a relentless pursuit of perfection.
              </p>
              <Link href="/about" className="btn-outline">
                Our Story
              </Link>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
              className={styles.trustImageWrapper}
            >
              <Image 
                src="/images/about-page-img.jpg" 
                alt="Clinic Interior" 
                fill 
                className="premium-image"
                style={{ objectFit: 'cover' }} 
              />
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
