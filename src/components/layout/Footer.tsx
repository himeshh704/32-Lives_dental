/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import content from "@/data/content.json";
import styles from "./Footer.module.css";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerGrid}`}>
        
        {/* Brand Section */}
        <div>
          <Link href="/" className={styles.logo}>
            <img src="/images/logo.png" alt="32 Lives" style={{ height: '50px', objectFit: 'contain', filter: 'brightness(0) invert(1)' }} />
          </Link>
          <p className={styles.tagline}>{content.tagline}</p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className={styles.heading}>Quick Links</h3>
          <ul className={styles.linkList}>
            <li><Link href="/" className={styles.link}>Home</Link></li>
            <li><Link href="/about" className={styles.link}>About Us</Link></li>
            <li><Link href="/services" className={styles.link}>Services</Link></li>
            <li><Link href="/contact" className={styles.link}>Contact</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className={styles.heading}>Contact</h3>
          <ul className={styles.contactList}>
            <li>
              <Phone size={18} className={styles.icon} />
              <span>
                {content.contact.phones[0]} <br />
                {content.contact.phones[1]}
              </span>
            </li>
            <li>
              <Mail size={18} className={styles.icon} />
              <span>{content.contact.emails[0]}</span>
            </li>
            <li>
              <MapPin size={18} className={styles.icon} />
              <span>{content.contact.address}</span>
            </li>
          </ul>
        </div>

      </div>

      <div className={styles.bottomBar}>
        <div className={`container ${styles.bottomBarContent}`}>
          <p>Copyright © {new Date().getFullYear()} 32 Lives. All Rights Reserved.</p>
          <p>Rebuilt with modern architecture.</p>
        </div>
      </div>
    </footer>
  );
}
