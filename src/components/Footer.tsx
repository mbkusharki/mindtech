import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, MessageSquare, Globe, Share2 } from "lucide-react";
import styles from "./Footer.module.css";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerGrid}`}>
        <div className={styles.brandCol}>
          <Link href="/" className={styles.logo}>
            <Image src="/logo.svg" alt="MINDTECH Logo" width={40} height={40} className={styles.logoImage} />
            <span className={styles.logoText}>MINDTECH</span>
          </Link>
          <p className={styles.description}>
            Delivering strategic, secure, and scalable intelligence-driven technology solutions to organizations worldwide.
          </p>
          <div className={styles.socialLinks}>
            <a href="#" className={styles.socialIcon} aria-label="Social"><MessageSquare size={20} /></a>
            <a href="#" className={styles.socialIcon} aria-label="Website"><Globe size={20} /></a>
            <a href="#" className={styles.socialIcon} aria-label="Share"><Share2 size={20} /></a>
          </div>
        </div>

        <div className={styles.linkCol}>
          <h4 className={styles.colTitle}>Services</h4>
          <ul className={styles.linkList}>
            <li><Link href="/services#ai">AI Solutions</Link></li>
            <li><Link href="/services#software">Software Development</Link></li>
            <li><Link href="/services#data">Data Analytics</Link></li>
            <li><Link href="/services#cyber">Cybersecurity</Link></li>
            <li><Link href="/services#training">Professional Training</Link></li>
          </ul>
        </div>

        <div className={styles.linkCol}>
          <h4 className={styles.colTitle}>Company</h4>
          <ul className={styles.linkList}>
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/insights">Insights</Link></li>
            <li><Link href="/contact">Contact</Link></li>
            <li><Link href="/careers">Careers</Link></li>
          </ul>
        </div>

        <div className={styles.linkCol}>
          <h4 className={styles.colTitle}>Contact</h4>
          <ul className={styles.contactList}>
            <li>
              <MapPin size={18} className={styles.contactIcon} />
              <span>7, Kwara Drive, War College Estate, 3rd Avenue, Gwarinpa Abuja</span>
            </li>
            <li>
              <Mail size={18} className={styles.contactIcon} />
              <a href="mailto:info@mindtech.com.ng">info@mindtech.com.ng</a>
            </li>
            <li>
              <Phone size={18} className={styles.contactIcon} />
              <a href="tel:+2348072222484">+234 807 222 2484</a>
            </li>
          </ul>
        </div>
      </div>
      
      <div className={styles.bottomBar}>
        <div className={`container ${styles.bottomContent}`}>
          <p>&copy; {currentYear} MINDTECH Limited. All rights reserved.</p>
          <div className={styles.legalLinks}>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
