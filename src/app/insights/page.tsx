"use client";

import { motion } from "framer-motion";
import { ArrowRight, Clock, User } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import styles from "./page.module.css";
import Link from "next/link";

const placeholderPosts = [
  {
    id: 1,
    title: "The Future of AI in Enterprise Resource Planning",
    category: "AI Solutions",
    author: "Dr. Sarah Chen",
    date: "Oct 15, 2026",
    excerpt: "How large language models are fundamentally changing how organizations manage resources and predict supply chain disruptions."
  },
  {
    id: 2,
    title: "Implementing Zero Trust Architecture in Legacy Systems",
    category: "Cybersecurity",
    author: "Marcus Johnson",
    date: "Oct 02, 2026",
    excerpt: "A practical guide to modernizing security protocols for organizations dealing with significant technical debt."
  },
  {
    id: 3,
    title: "Data Warehousing Strategies for Real-Time Analytics",
    category: "Data Analytics",
    author: "Elena Rodriguez",
    date: "Sep 28, 2026",
    excerpt: "Comparing modern data warehouse solutions and architectures for sub-second query performance on big data."
  },
  {
    id: 4,
    title: "Why Technical Training Fails (And How to Fix It)",
    category: "Training",
    author: "David Kim",
    date: "Sep 14, 2026",
    excerpt: "Analyzing the gap between corporate training investments and actual capability improvement in development teams."
  },
  {
    id: 5,
    title: "Micro-frontends: When and Why to Use Them",
    category: "Software Development",
    author: "Amira Hassan",
    date: "Sep 05, 2026",
    excerpt: "Breaking down monolithic frontend applications into scalable, independently deployable architectures."
  },
  {
    id: 6,
    title: "The Ethical Implications of Predictive Policing AI",
    category: "AI Ethics",
    author: "Dr. Sarah Chen",
    date: "Aug 22, 2026",
    excerpt: "Examining bias, transparency, and accountability in machine learning models deployed in public sector security."
  }
];

export default function Insights() {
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
              MINDTECH <span className="text-gradient">Insights</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className={styles.subtitle}
            >
              Thought leadership, technical deep-dives, and strategic perspectives on the future of technology.
            </motion.p>
          </div>
        </section>

        {/* Blog Grid */}
        <section className={`section ${styles.blogSection}`}>
          <div className="container">
            <div className={styles.blogGrid}>
              {placeholderPosts.map((post, index) => (
                <motion.article 
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={styles.blogCard}
                >
                  <div className={styles.categoryBadge}>{post.category}</div>
                  
                  <div className={styles.cardContent}>
                    <h2 className={styles.postTitle}>
                      <Link href={`#`}>{post.title}</Link>
                    </h2>
                    <p className={styles.postExcerpt}>{post.excerpt}</p>
                    
                    <div className={styles.postMeta}>
                      <div className={styles.metaItem}>
                        <User size={14} />
                        <span>{post.author}</span>
                      </div>
                      <div className={styles.metaItem}>
                        <Clock size={14} />
                        <span>{post.date}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className={styles.readMore}>
                    Read Article <ArrowRight size={16} />
                  </div>
                </motion.article>
              ))}
            </div>
            
            <div className={styles.pagination}>
              <button className={styles.pageBtn} disabled>Previous</button>
              <button className={`${styles.pageBtn} ${styles.pageActive}`}>1</button>
              <button className={styles.pageBtn}>2</button>
              <button className={styles.pageBtn}>3</button>
              <button className={styles.pageBtn}>Next</button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
