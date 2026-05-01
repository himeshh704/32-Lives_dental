"use client";

import { motion } from "framer-motion";
import content from "@/data/content.json";
import styles from "./services.module.css";
import { Check } from "lucide-react";
import Link from "next/link";

export default function Services() {
  return (
    <div className={styles.servicesPage}>
      <section className={styles.pageHeader}>
        <div className="container">
          <motion.h1 
            className="heading-xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Premium <span className="text-accent" style={{color: "var(--accent-primary)"}}>Dental Services</span>
          </motion.h1>
          <motion.p 
            className="text-lg"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Comprehensive treatments tailored to your unique smile.
          </motion.p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className={styles.servicesGrid}>
            {content.services.map((service, i) => (
              <motion.div 
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className={`glass-panel ${styles.serviceCard}`}
              >
                <div className={styles.iconWrapper}>
                  <Check size={24} className={styles.icon} />
                </div>
                <h3>{service.title}</h3>
                <p className="text-lg">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.ctaSection}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 className="heading-lg" style={{ marginBottom: '1.5rem' }}>Not sure what you need?</h2>
          <p className="text-lg" style={{ marginBottom: '2.5rem' }}>Schedule a consultation with our experts.</p>
          <Link href="/contact" className="btn btn-primary">
            Book a Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}
