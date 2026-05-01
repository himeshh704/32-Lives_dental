"use client";

import { motion } from "framer-motion";
import content from "@/data/content.json";
import styles from "./contact.module.css";
import { Phone, Mail, MapPin, Send } from "lucide-react";

export default function Contact() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    alert("Thank you! Your enquiry has been sent.");
  };

  return (
    <div className={styles.contactPage}>
      <section className={styles.pageHeader}>
        <div className="container">
          <motion.h1 
            className="heading-xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Get in <span style={{color: "var(--accent-primary)"}}>Touch</span>
          </motion.h1>
          <motion.p 
            className="text-lg"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            We&apos;d love to hear from you. Book an appointment or ask us a question.
          </motion.p>
        </div>
      </section>

      <section className="section-padding">
        <div className={`container ${styles.contactGrid}`}>
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={styles.contactInfo}
          >
            <h2 className="heading-lg" style={{ marginBottom: '2rem' }}>Contact Information</h2>
            
            <div className={styles.infoCard}>
              <div className={styles.iconWrapper}>
                <Phone size={24} className={styles.icon} />
              </div>
              <div>
                <h3>Phone</h3>
                <p><a href={`tel:${content.contact.phones[0]}`}>{content.contact.phones[0]}</a></p>
                <p><a href={`tel:${content.contact.phones[1]}`}>{content.contact.phones[1]}</a></p>
              </div>
            </div>

            <div className={styles.infoCard}>
              <div className={styles.iconWrapper}>
                <Mail size={24} className={styles.icon} />
              </div>
              <div>
                <h3>Email</h3>
                <p><a href={`mailto:${content.contact.emails[0]}`}>{content.contact.emails[0]}</a></p>
                <p><a href={`mailto:${content.contact.emails[1]}`}>{content.contact.emails[1]}</a></p>
              </div>
            </div>

            <div className={styles.infoCard}>
              <div className={styles.iconWrapper}>
                <MapPin size={24} className={styles.icon} />
              </div>
              <div>
                <h3>Location</h3>
                <p>{content.contact.address}</p>
                <p className={styles.hours}>{content.contact.hours}</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className={`glass-panel ${styles.formContainer}`}
          >
            <h2 className="heading-md" style={{ marginBottom: '2rem' }}>Send an Enquiry</h2>
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.formGroup}>
                <label htmlFor="name">Full Name</label>
                <input type="text" id="name" required placeholder="John Doe" />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="phone">Phone Number</label>
                <input type="tel" id="phone" required placeholder="+91 90000 00000" />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="service">Interested Service</label>
                <select id="service">
                  <option value="">Select a service...</option>
                  {content.services.map(s => <option key={s.title} value={s.title}>{s.title}</option>)}
                </select>
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="message">Message</label>
                <textarea id="message" rows={4} placeholder="How can we help you?"></textarea>
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '1rem' }}>
                Submit Enquiry <Send size={18} style={{ marginLeft: '0.5rem' }} />
              </button>
            </form>
          </motion.div>

        </div>
      </section>

      {/* Map Section */}
      <section className={styles.mapSection}>
        <div className={styles.mapPlaceholder}>
          <p>Google Maps Integration Here</p>
          <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{content.contact.address}</span>
        </div>
      </section>
    </div>
  );
}
