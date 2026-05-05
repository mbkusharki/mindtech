"use client";

import { motion } from "framer-motion";
import { Target, Lightbulb, Users, ArrowRight } from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import styles from "./page.module.css";

export default function About() {
  return (
    <>
      <Navbar />
      <main className={styles.main}>
        {/* Page Header */}
        <section className={styles.header}>
          <div className={`container ${styles.headerContainer}`}>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={styles.title}
            >
              Pioneering <span className="text-gradient">Digital Excellence</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className={styles.subtitle}
            >
              MINDTECH Limited is a leading IT consulting and technology solutions provider, dedicated to transforming how organizations operate in the digital age.
            </motion.p>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className={`section ${styles.missionSection}`}>
          <div className="container">
            <div className={styles.missionGrid}>
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={styles.missionCard}
              >
                <div className={styles.iconWrapper}>
                  <Target size={32} />
                </div>
                <h2>Our Mission</h2>
                <p>
                  To design, build, and secure intelligent digital systems that solve real business problems. We empower organizations across sectors to achieve operational excellence through scalable technology.
                </p>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={styles.missionCard}
              >
                <div className={styles.iconWrapperTeal}>
                  <Lightbulb size={32} />
                </div>
                <h2>Our Vision</h2>
                <p>
                  To be the most trusted strategic technology partner globally, recognized for delivering innovative, intelligence-driven solutions that shape the future of enterprise operations.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Positioning */}
        <section className={`section ${styles.positioningSection}`}>
          <div className={`container ${styles.posContainer}`}>
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={styles.posContent}
            >
              <h2>The MINDTECH Difference</h2>
              <p className={styles.leadText}>
                We are not just another IT firm. We are a high-level, intelligence-driven technology partner.
              </p>
              <div className={styles.features}>
                <div className={styles.featureItem}>
                  <Users className={styles.featureIcon} />
                  <div>
                    <h3>Strategic Partnership</h3>
                    <p>We align our technical solutions perfectly with your overarching business objectives.</p>
                  </div>
                </div>
                <div className={styles.featureItem}>
                  <Target className={styles.featureIcon} />
                  <div>
                    <h3>Precision Execution</h3>
                    <p>From architecture to deployment, our methodologies ensure scalable and secure outcomes.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* CTA */}
        <section className="section">
          <div className="container" style={{ textAlign: "center" }}>
            <h2 style={{ fontSize: "2rem", marginBottom: "1.5rem" }}>Work With Us</h2>
            <p style={{ color: "var(--text-secondary)", marginBottom: "2rem", maxWidth: "600px", marginInline: "auto" }}>
              Ready to transform your organizational capabilities? Let's discuss your technology needs.
            </p>
            <Link href="/contact" className={styles.ctaButtonPrimary}>
              Get in Touch <ArrowRight size={18} />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
