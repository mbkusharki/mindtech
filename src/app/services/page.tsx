"use client";

import { motion } from "framer-motion";
import { Brain, Code, LineChart, Shield, GraduationCap, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import styles from "./page.module.css";
import Link from "next/link";

const servicesDetails = [
  {
    id: "ai",
    title: "AI Solutions",
    icon: Brain,
    description: "We design and deploy cutting-edge Artificial Intelligence models that automate complex processes, unlock deep insights from unstructured data, and enhance organizational decision-making.",
    features: [
      "Natural Language Processing & LLMs",
      "Computer Vision & Pattern Recognition",
      "Predictive Analytics & Forecasting",
      "Process Automation"
    ]
  },
  {
    id: "software",
    title: "Software Development",
    icon: Code,
    description: "Our engineering team builds custom, scalable software applications using modern architectural paradigms. We focus on performance, security, and exceptional user experiences.",
    features: [
      "Enterprise Web Applications",
      "Cloud-Native Architecture",
      "API Development & Integration",
      "Legacy System Modernization"
    ]
  },
  {
    id: "data",
    title: "Data Analytics",
    icon: LineChart,
    description: "Transform your raw data into a strategic asset. We build robust data pipelines and interactive dashboards that deliver real-time, actionable business intelligence.",
    features: [
      "Data Warehousing & ETL",
      "Business Intelligence Dashboards",
      "Big Data Infrastructure",
      "Real-time Data Streaming"
    ]
  },
  {
    id: "cyber",
    title: "Cybersecurity",
    icon: Shield,
    description: "Protect your critical digital infrastructure. We implement comprehensive security frameworks to defend against advanced threats, ensure compliance, and mitigate risks.",
    features: [
      "Security Audits & Penetration Testing",
      "Zero Trust Architecture",
      "Threat Intelligence & Monitoring",
      "Compliance Management (ISO, GDPR)"
    ]
  },
  {
    id: "training",
    title: "Professional Training",
    icon: GraduationCap,
    description: "Equip your workforce with the skills needed to thrive in the digital economy. We offer specialized training programs led by industry experts.",
    features: [
      "AI & Machine Learning Bootcamps",
      "Secure Coding Practices",
      "Data Science Essentials",
      "Executive Tech Strategy"
    ]
  }
];

export default function Services() {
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
              Our <span className="text-gradient">Services</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className={styles.subtitle}
            >
              Comprehensive technology solutions designed to solve complex challenges and scale your operations.
            </motion.p>
          </div>
        </section>

        {/* Services List */}
        <section className="section">
          <div className="container">
            <div className={styles.servicesList}>
              {servicesDetails.map((service, index) => {
                const Icon = service.icon;
                const isEven = index % 2 === 0;
                
                return (
                  <motion.div 
                    key={service.id}
                    id={service.id}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className={`${styles.serviceRow} ${isEven ? '' : styles.serviceRowReverse}`}
                  >
                    <div className={styles.serviceContent}>
                      <div className={styles.iconWrapper}>
                        <Icon size={32} />
                      </div>
                      <h2 className={styles.serviceTitle}>{service.title}</h2>
                      <p className={styles.serviceDescription}>{service.description}</p>
                      
                      <ul className={styles.featureList}>
                        {service.features.map((feature, fIndex) => (
                          <li key={fIndex}>
                            <CheckCircle2 className={styles.checkIcon} size={20} />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className={styles.serviceVisual}>
                      <div className={styles.visualPlaceholder}>
                        <Icon size={80} className={styles.watermarkIcon} />
                        <div className={styles.visualOverlay}></div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className={`section ${styles.ctaSection}`}>
          <div className="container" style={{ textAlign: "center" }}>
            <h2>Ready to transform your technical infrastructure?</h2>
            <p style={{ color: "var(--text-secondary)", margin: "1.5rem auto 2.5rem", maxWidth: "600px" }}>
              Our experts are ready to architect the perfect solution for your specific organizational needs.
            </p>
            <Link href="/contact" className={styles.ctaButton}>
              Request a Technical Consultation
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
