"use client";

import { motion } from "framer-motion";
import { Brain, Code, LineChart, Shield, GraduationCap, ArrowRight } from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServiceCard from "@/components/ServiceCard";
import styles from "./page.module.css";

const services = [
  {
    title: "AI Solutions",
    description: "Build intelligent systems that automate processes, generate insights, and enhance decision-making capabilities.",
    icon: Brain,
    link: "/services#ai"
  },
  {
    title: "Software Development",
    description: "Custom, scalable applications designed to solve complex business challenges with modern architecture.",
    icon: Code,
    link: "/services#software"
  },
  {
    title: "Data Analytics",
    description: "Transform raw data into actionable intelligence with advanced analytics and predictive modeling.",
    icon: LineChart,
    link: "/services#data"
  },
  {
    title: "Cybersecurity",
    description: "Robust security frameworks to protect your digital assets, ensure compliance, and mitigate risks.",
    icon: Shield,
    link: "/services#cyber"
  },
  {
    title: "Professional Training",
    description: "Empower your team with cutting-edge skills in AI, development, data, and security.",
    icon: GraduationCap,
    link: "/services#training"
  }
];

export default function Home() {
  return (
    <>
      <Navbar />
      <main className={styles.main}>
        {/* Hero Section */}
        <section className={styles.hero}>
          <div className={styles.heroBackground}>
            <div className={styles.gradientOrb1}></div>
            <div className={styles.gradientOrb2}></div>
            <div className={styles.gridOverlay}></div>
          </div>
          
          <div className={`container ${styles.heroContainer}`}>
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className={styles.heroContent}
            >
              <div className={styles.badge}>
                <span className={styles.badgeDot}></span>
                Leading the Future of Digital Transformation
              </div>
              <h1 className={styles.heroTitle}>
                Intelligence-Driven <br />
                <span className="text-gradient">Technology Solutions</span>
              </h1>
              <p className={styles.heroDescription}>
                We help organizations design, build, secure, and scale intelligent digital systems that solve real business problems.
              </p>
              <div className={styles.heroActions}>
                <Link href="/contact" className={styles.primaryButton}>
                  Start a Project
                </Link>
                <Link href="/services" className={styles.secondaryButton}>
                  Explore Services <ArrowRight size={18} />
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Value Proposition Section */}
        <section className={`section ${styles.valueSection}`}>
          <div className={`container ${styles.valueContainer}`}>
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className={styles.valueText}
            >
              <h2 className={styles.sectionTitle}>More Than Just an IT Firm</h2>
              <p className={styles.sectionDescription}>
                MINDTECH Limited is positioned as a high-level, intelligence-driven technology partner. We don't just build software; we engineer strategic, secure, and scalable solutions that drive measurable business growth and operational excellence.
              </p>
              <Link href="/about" className={styles.textLink}>
                Learn more about our mission <ArrowRight size={16} />
              </Link>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className={styles.statsGrid}
            >
              <div className={styles.statCard}>
                <h3 className="text-gradient">200+</h3>
                <p>Projects Delivered</p>
              </div>
              <div className={styles.statCard}>
                <h3 className="text-gradient">50+</h3>
                <p>Enterprise Clients</p>
              </div>
              <div className={styles.statCard}>
                <h3 className="text-gradient">99%</h3>
                <p>System Uptime</p>
              </div>
              <div className={styles.statCard}>
                <h3 className="text-gradient">24/7</h3>
                <p>Support & Monitoring</p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Services Section */}
        <section className={`section ${styles.servicesSection}`}>
          <div className="container">
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>Our Core Expertise</h2>
              <p className={styles.sectionDescriptionCenter}>
                Comprehensive technology solutions tailored for government agencies, private enterprises, and ambitious SMEs.
              </p>
            </div>
            
            <div className={styles.servicesGrid}>
              {services.map((service, index) => (
                <ServiceCard 
                  key={index}
                  title={service.title}
                  description={service.description}
                  icon={service.icon}
                  link={service.link}
                  delay={index * 0.1}
                />
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className={`section ${styles.ctaSection}`}>
          <div className={`container ${styles.ctaContainer}`}>
            <div className={styles.ctaCard}>
              <div className={styles.ctaGlow}></div>
              <div className={styles.ctaContent}>
                <h2 className={styles.ctaTitle}>Ready to Scale Your Operations?</h2>
                <p className={styles.ctaDescription}>
                  Partner with MINDTECH to leverage cutting-edge AI, robust software architecture, and enterprise-grade security.
                </p>
                <Link href="/contact" className={styles.ctaButtonPrimary}>
                  Schedule a Consultation
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
