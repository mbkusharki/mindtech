"use client";

import { motion } from "framer-motion";
import { ArrowRight, type LucideIcon } from "lucide-react";
import Link from "next/link";
import styles from "./ServiceCard.module.css";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  link: string;
  delay?: number;
}

export default function ServiceCard({ title, description, icon: Icon, link, delay = 0 }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className={styles.cardWrapper}
    >
      <Link href={link} className={styles.card}>
        <div className={styles.iconWrapper}>
          <Icon className={styles.icon} size={28} />
        </div>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
        <div className={styles.linkText}>
          Explore Solution <ArrowRight size={16} className={styles.arrow} />
        </div>
        <div className={styles.glowEffect}></div>
      </Link>
    </motion.div>
  );
}
